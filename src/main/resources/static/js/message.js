function parseJwt(token) {
    try { return JSON.parse(atob(token.split('.')[1])); } catch { return {}; }
}
const accessToken = localStorage.getItem('accessToken');
const user = parseJwt(accessToken);
const myUserId = user && user.userId;
const myUserName = user && user.userName;

let stompClient = null;
let currentChatUser = null;
let userMap = {}; // id => user

// ==== Khi vào trang, ưu tiên chat với lastChatUserId nếu có ====
document.addEventListener('DOMContentLoaded', function() {
    const lastChatUserId = localStorage.getItem('lastChatUserId');
    loadUserList(lastChatUserId); // truyền id này vào để auto chọn
    connect();
});

// ==== 1. Load user list từ API ====
function loadUserList(preferedUserId) {
    // Fix issue where localStorage might save the string "null"
    if (preferedUserId === "null") {
        preferedUserId = null;
    }

    fetch('/tourify/api/messages/users', {
        headers: { Authorization: 'Bearer ' + accessToken }
    })
    .then(res => res.json())
    .then(usersRes => {
        // Handle case where backend returns APIResponse (error or wrapped)
        let users = [];
        if (Array.isArray(usersRes)) {
            users = usersRes;
        } else if (usersRes && usersRes.result && Array.isArray(usersRes.result)) {
            users = usersRes.result;
        } else if (usersRes && usersRes.code && usersRes.code !== 1000) {
            console.error("API error fetching messages/users:", usersRes);
        }

        const usersArr = users.map(u => ({
            id: u.userId || u.id,
            name: u.userName || u.name,
            avatar: u.avatar || 'https://via.placeholder.com/44',
            online: u.online
        }));
        renderUserList(usersArr);

        if (preferedUserId && usersArr.some(u => u.id === preferedUserId)) {
            startChat(preferedUserId);
        } else if (preferedUserId) {
            // Tự động gọi API lấy thông tin user muốn chat và add vào danh sách
            fetch(`/tourify/api/user/${preferedUserId}`, {
                headers: { Authorization: 'Bearer ' + accessToken }
            })
            .then(res => res.json())
            .then(userRes => {
                if (userRes.code === 1000 && userRes.result) {
                    const user = userRes.result;
                    const newUser = {
                        id: user.userId,
                        name: user.userName || user.companyName || "Người dùng",
                        avatar: user.avatar || 'https://via.placeholder.com/44',
                        online: user.online || false
                    };
                    usersArr.push(newUser);
                    userMap[newUser.id] = newUser;
                    renderUserList(usersArr);
                    startChat(newUser.id);
                } else {
                    console.error("Failed to fetch preferred user details:", userRes);
                    showEmptyState();
                }
            }).catch(e => {
                console.error("Error fetching preferred user:", e);
                showEmptyState();
            });

        } else if (usersArr.length > 0) {
            startChat(usersArr[0].id);
        } else {
            showEmptyState();
        }
    }).catch(e => {
        console.error("Error loading user list:", e);
        showEmptyState();
    });
}

function showEmptyState() {
    currentChatUser = null;
    document.getElementById('chatAvatar').style.display = 'none';
    document.getElementById('chatUserName').textContent = 'Chưa có cuộc trò chuyện';
    document.getElementById('chatUserStatus').textContent = 'Vui lòng chọn một người dùng để bắt đầu trò chuyện.';
    document.getElementById('chatMessages').innerHTML = '<div class="text-center text-muted mt-5"><i class="fas fa-comments fa-3x mb-3 text-light"></i><p>Bạn chưa có tin nhắn nào.</p></div>';
    document.querySelector('.chat-input-bar').style.display = 'none';
}


// ==== 2. Render user list và setup click ====
function renderUserList(users) {
    const el = document.getElementById('userList');
    el.innerHTML = users.map(u => `
        <div class="user-item" data-id="${u.id}">
            <img src="${u.avatar}" class="avatar"/>
            <div>
                <div class="fw-bold">${u.name}</div>
                <div style="font-size:12px; color:${u.online ? '#20b876' : '#bbb'}">
                    ${u.online ? 'Online' : 'Offline'}
                </div>
            </div>
        </div>
    `).join('');
    users.forEach(u => userMap[u.id] = u);

    // Gắn sự kiện click cho từng user-item
    document.querySelectorAll('.user-item').forEach(item => {
        item.onclick = function() {
            const userId = item.getAttribute('data-id');
            startChat(userId);
        }
    });
}
window.startChat = startChat; // expose for HTML if cần

// ==== 3. Khi chọn user, load lịch sử chat ====
function startChat(userId) {
    if (!userMap[userId]) return;
    currentChatUser = userMap[userId];
    localStorage.setItem('lastChatUserId', userId); // Lưu lại cho lần reload sau

    // Đánh dấu active user trong danh sách
    document.querySelectorAll('.user-item').forEach(e => e.classList.remove('active'));
    const activeEl = document.querySelector(`.user-item[data-id="${userId}"]`);
    if (activeEl) activeEl.classList.add('active');

    // Cập nhật header chat và hiển thị lại các phần tử bị ẩn
    document.getElementById('chatAvatar').style.display = 'block';
    document.querySelector('.chat-input-bar').style.display = 'flex';
    document.getElementById('chatAvatar').src = currentChatUser.avatar;
    document.getElementById('chatUserName').textContent = currentChatUser.name;
    document.getElementById('chatUserStatus').textContent = currentChatUser.online ? 'Đang hoạt động' : '';

    // Tải lịch sử tin nhắn
    document.getElementById('chatMessages').innerHTML = '';
    loadHistory(userId);
}

// ==== 4. Load lịch sử chat từ API ====
function loadHistory(userId) {
    fetch(`/tourify/api/messages/history?with=${userId}`, {
        headers: { Authorization: 'Bearer ' + accessToken }
    })
    .then(res => res.json())
    .then(historyRes => {
        let history = [];
        if (Array.isArray(historyRes)) {
            history = historyRes;
        } else if (historyRes && historyRes.result && Array.isArray(historyRes.result)) {
            history = historyRes.result;
        } else if (historyRes && historyRes.code && historyRes.code !== 1000) {
            console.error("API error fetching message history:", historyRes);
        }

        document.getElementById('chatMessages').innerHTML = '';
        history.forEach(m => addMessage(m, m.senderId === myUserId));
        
        // Gọi API đánh dấu đã đọc
        fetch(`/tourify/api/messages/mark-read?with=${userId}`, {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + accessToken }
        }).catch(e => console.error("Error marking messages as read: ", e));
    })
    .catch(e => console.error("Error loading chat history:", e));
}

// ==== 5. Thêm tin nhắn vào khung chat ====
function addMessage(msg, mine = false) {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML += `
        <div class="msg-row${mine ? ' mine' : ''}">
            <div class="msg-meta">${mine ? 'Bạn' : (currentChatUser ? currentChatUser.name : '')}</div>
            <div class="msg-bubble">${msg.content}</div>
        </div>
    `;
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ==== 6. Kết nối Websocket để nhận tin nhắn realtime ====
function connect() {
    const socket = new SockJS('/tourify/ws');
    stompClient = Stomp.over(socket);
    stompClient.connect(
        { Authorization: 'Bearer ' + accessToken },
        function (frame) {
            stompClient.subscribe(`/user/queue/messages`, function (message) {
                const msg = JSON.parse(message.body);
                // Nếu đang chat với user này thì show lên
                if (currentChatUser && msg.senderId === currentChatUser.id) {
                    addMessage(msg, false);
                } else {
                    // Nếu muốn, thêm badge chưa đọc ở sidebar
                }
            });
        }
    );
}

// ==== 7. Gửi tin nhắn ====
function sendMessage(e) {
    e.preventDefault();
    if (!currentChatUser) return;
    const input = document.getElementById('msgInput');
    const content = input.value.trim();
    if (!content) return;
    stompClient.send(
        "/app/chat.private.send",
        { Authorization: "Bearer " + accessToken },
        JSON.stringify({
            receiverId: currentChatUser.id,
            content: content
        })
    );
    addMessage({ senderId: myUserId, content: content }, true);
    input.value = '';
}

// ==== 8. Khởi tạo gửi tin nhắn (bắt sự kiện submit form) ====
document.querySelector('.chat-input-bar').onsubmit = sendMessage;

// ==== 9. Quay về trang chủ (đã phân quyền) ====
document.getElementById("goHomeBtn").addEventListener("click", function(e) {
    e.preventDefault();
    const role = localStorage.getItem('role');
    if (role === 'SUB_COMPANY') {
        window.location.href = "/tourify/dashboard";
    } else {
        window.location.href = "/tourify/landing";
    }
});
