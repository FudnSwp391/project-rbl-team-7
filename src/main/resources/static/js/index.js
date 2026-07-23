// Override fetch to handle 403 locked account globally
const originalFetch = window.fetch;
window.fetch = async function(...args) {
    const response = await originalFetch(...args);
    if (response.status === 403) {
        try {
            const clonedResponse = response.clone();
            const data = await clonedResponse.json();
            if (data && data.code === 403 && data.message && data.message.includes("khóa")) {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("username");
                localStorage.removeItem("role");
                
                const showLockPopup = () => {
                    Swal.fire({
                        title: 'Tài khoản bị khóa!',
                        text: 'Tài khoản của bạn đã bị Admin khóa. Vui lòng liên hệ quản trị viên.',
                        icon: 'error',
                        confirmButtonText: 'Đã hiểu'
                    }).then(() => {
                        window.location.href = "/tourify/login";
                    });
                };

                if (typeof Swal === 'undefined') {
                    const script = document.createElement('script');
                    script.src = "https://cdn.jsdelivr.net/npm/sweetalert2@11";
                    script.onload = showLockPopup;
                    document.head.appendChild(script);
                } else {
                    showLockPopup();
                }
            }
        } catch (e) {
            // Ignore
        }
    }
    return response;
};

document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-custom");
    const dropdownItems = document.querySelectorAll(
        ".dropdown-menu .dropdown-item"
    );
    const userMenu = document.getElementById("userMenu");
    const accessToken = localStorage.getItem("accessToken");


    navLinks.forEach((link) => {
        link.addEventListener("click", function () {
            navLinks.forEach((l) => l.classList.remove("active"));
            this.classList.add("active");
            userMenu.classList.remove("active");
        });
    });


    dropdownItems.forEach((item) => {
        item.addEventListener("click", function () {
            dropdownItems.forEach((i) => i.classList.remove("active"));
            this.classList.add("active");
            userMenu.classList.add("active");
        });
    });

    const username = localStorage.getItem("username");
    const userSpan = document.querySelector("#userMenu span span");
    if (userSpan) {
        userSpan.textContent = username ? username : "User";
    }

    // Hiển thị Dashboard nếu role là ADMIN
    function parseJwt(token) {
        try { return JSON.parse(atob(token.split('.')[1])); }
        catch { return {}; }
    }
    const user = parseJwt(accessToken);
    const userRole = (user && user.role || '').toUpperCase();

    if (userRole === "ADMIN" || userRole === "SUB_COMPANY") {
        const dashboardLink = document.getElementById("dashboard-link");
        if (dashboardLink) dashboardLink.style.display = "block";
    }
});