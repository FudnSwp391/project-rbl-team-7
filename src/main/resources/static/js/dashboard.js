let toursData = []; // lưu toàn bộ danh sách tour
let currentPage = 1; // trang hiện tại
let sortField = null;
let sortDir = "asc"; // 'asc' hoặc 'desc'
let currentMediaType = null;

// Promotion variables
let promotionsData = []; // lưu toàn bộ danh sách promotion
let currentPromotionPage = 1; // trang hiện tại cho promotion
let promotionSortField = null;
let promotionSortDir = "asc"; // 'asc' hoặc 'desc'
let currentEditingPromotion = null; // lưu promotion đang được chỉnh sửa

const requiredFields = [
  { selector: "#productName", label: "Product Name" },
  { selector: "#productDescription", label: "Description" },
  { selector: "#basePrice", label: "Base Price" },
  { selector: "#minPeople", label: "Min People" },
  { selector: "#maxPeople", label: "Max People" },
  { selector: "#duration", label: "Duration" },
  { selector: "#place", label: "Place" },
  { selector: "#categorySelect", label: "Category" },
  { selector: "#statusSelect", label: "Status" },
  { selector: "#startDate", label: "Start Date" },
  { selector: "#repeatTimes", label: "Repeat Times" },
  { selector: "#repeatCycle", label: "Repeat Cycle" },
];
const toastEl = document.getElementById("liveToast");
const toast = toastEl ? new bootstrap.Toast(toastEl) : null;
const pageSize = 6; // số tour mỗi trang
const pages = {
  /* === 1. DASHBOARD === */
  dashboard: {
    title: "Dashboard",
    breadcrumbs: [],
    content: `
    <div class="container-fluid py-4">
      <!-- Dashboard content starts here -->      <!-- ==== KPI cards (5 cards) ==== -->
      <div class="row gy-3 gx-3 mb-4">

        <!-- Total Booking -->
        <div class="col">
          <div class="card-kpi h-100">
            <div class="icon-wrap bg-booking"><i class="bi bi-cart-check"></i></div>
            <div class="kpi-body">
              <span class="kpi-title">Total Booking</span>
              <h4 class="kpi-number" id="bookingCount"><span class="kpi-value"></span></h4>
            </div>
            <span class="badge-growth bg-success-subtle text-success" id="bookingGrowth"></span>
          </div>
        </div>

        <!-- Total Tour -->
        <div class="col">
          <div class="card-kpi h-100">
            <div class="icon-wrap bg-tour"><i class="bi bi-compass"></i></div>
            <div class="kpi-body">
              <span class="kpi-title">Total Tour</span>
              <h4 class="kpi-number" id="tourCount"><span class="kpi-value"></span></h4>
            </div>
            <span class="badge-growth bg-secondary-subtle text-secondary" id="tourGrowth"></span>
          </div>
        </div>

        <!-- Total Revenue -->
        <div class="col">
          <div class="card-kpi h-100">
            <div class="icon-wrap bg-revenue"><i class="bi bi-cash-stack"></i></div>
            <div class="kpi-body">
              <span class="kpi-title">Total Revenue</span>
              <h4 class="kpi-number" id="revenueCount"><span class="kpi-value">—</span></h4>
            </div>
            <span class="badge-growth bg-success-subtle text-success" id="revenueGrowth"></span>
          </div>
        </div>

        <!-- Total Customers -->
        <div class="col">
          <div class="card-kpi h-100">
            <div class="icon-wrap bg-customer"><i class="bi bi-people"></i></div>
            <div class="kpi-body">
              <span class="kpi-title">Total Customers</span>
              <h4 class="kpi-number" id="customerCount"><span class="kpi-value">—</span></h4>
            </div>
            <span class="badge-growth bg-success-subtle text-success" id="customerGrowth"></span>
          </div>
        </div>

        <!-- Companies -->
        <div class="col">
          <div class="card-kpi h-100">
            <div class="icon-wrap bg-company"><i class="bi bi-building"></i></div>
            <div class="kpi-body">
              <span class="kpi-title">Companies</span>
              <h4 class="kpi-number" id="companyCount"><span class="kpi-value">—</span></h4>
            </div>
            <span class="badge-growth bg-secondary-subtle text-secondary" id="companyGrowth"></span>
          </div>
        </div>

      </div>

      <!-- ==== Top Tour Booking + Sales by Company ==== -->
      <div class="row g-4 mt-1">
        <!-- left 8 cols -->
        <div class="col-lg-8">
          <div class="card-glass p-4 h-100">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h5 class="fw-bold mb-0">Top Tour Booking</h5>
              <button class="btn btn-outline-success btn-sm" id="tourFilterBtn">
                <i class="bi bi-sliders"></i> Filters
              </button>
            </div>

            <table class="table table-modern mb-2" id="topTourTable">
              <thead class="table-success text-nowrap">
                <tr>
                  <th>Tours</th><th>Booking</th><th>Price</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                <!-- JS render -->
              </tbody>
            </table>

            <!-- simple pagination -->
            <nav class="d-flex justify-content-end">
              <ul class="pagination pagination-sm mb-0" id="topTourPagination">
                <!-- JS render -->
              </ul>
            </nav>
          </div>
        </div>

        <!-- right 4 cols -->
        <div class="col-lg-4">
          <div class="card-glass p-4 h-100">
            <h5 class="fw-bold mb-3">Sales by Companies</h5>
            <small class="text-muted">Sales performance by company</small>
            <ul class="list-group list-group-flush mt-3" id="salesCompanyList">
              <!-- JS render -->
            </ul>
          </div>
        </div>
      </div>

      <!-- ==== Recent Bookings ==== -->
      <div class="card-glass p-4 mt-4">
        <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
          <h5 class="fw-bold mb-0">
            Recent Bookings
            <span class="badge bg-success-subtle text-success ms-2" id="recentOrderBadge"></span>
          </h5>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-success btn-sm" id="bookingFilterBtn">
              <i class="bi bi-sliders"></i> Filters
            </button>
            <button class="btn btn-success btn-sm" id="seeMoreBookingBtn">See More</button>
          </div>
        </div>
        <table class="table table-modern" id="recentBookingTable">
          <thead class="table-success text-nowrap">
            <tr>
              <th><input type="checkbox"></th>
              <th>Booking ID</th>
              <th>Booking Tour</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th class="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            <!-- JS render -->
          </tbody>
        </table>
        <!-- pagination -->
        <nav class="d-flex justify-content-end">
          <ul class="pagination pagination-sm mb-0" id="recentBookingPagination">
            <!-- JS render -->
          </ul>
        </nav>
      </div>
    </div>
  `,
  },

  /* === 2. TOUR LIST === */
  tourList: {
    title: "Tour List",
    breadcrumbs: ["dashboard"],
    content: `         
          <div class="container py-4">
            <!-- Các button, search box đặt ở đây -->
            <div class="d-flex mb-3 align-items-center flex-wrap gap-3 justify-content-between">
              <!-- Search box bên trái -->
              <div class="flex-grow-1" style="min-width:240px;max-width:520px;">
                <input class="form-control-mint w-100" type="text" placeholder="Search tour. . ." />
              </div>
              <!-- 2 nút bên phải -->
              <div class="d-flex gap-3 flex-shrink-0">
                <button class="btn-mint-filter" type="button">
                  <i class="bi bi-funnel"></i> Filters
                </button>
                <button class="btn-mint-accent" type="button"
                        onclick="loadPage('addTour')">
                  <i class="bi bi-plus"></i> Add Tour
                </button>
                <button id="btnDeleteSelected" class="btn btn-danger" type="button">
                    <i class="bi bi-trash me-1"></i> Delete Selected
                </button>
              </div>
            </div>
        
            <!-- Đây là div cũ giữ nguyên để render JS vào -->
            <div id="tourListBody"></div>
          </div>
          `,
  },

  /* === 3. ADD TOUR (nguyên bản, đã có UI hiện đại) === */
  addTour: {
    title: "Add Tour",
    breadcrumbs: ["dashboard", "tourList"],
    content: `
          <div class="container-fluid px-4 py-4">
            <div class="row g-4">
                <div class="col-lg-9">
                    <div class="card p-4">
                        <div class="form-section-title">General Information</div>
                        <input type="text" id="productName" class="form-control mb-3" placeholder="Type product name here...">
                        <textarea id="productDescription" class="form-control mb-4" rows="3" placeholder="Type product description here..."></textarea>
        
        
                        <div class="form-section-title">Media</div>
                        <div class="dropzone mb-3" id="imageDropzone">
                        <i class="fas fa-image mb-2 fa-2x text-success"></i><br>
                        Drag and drop image here, or click add image
                        <div class="mt-2">
                            <button class="btn btn-success btn-sm mt-2" data-bs-toggle="modal" data-bs-target="#mediaModal" onclick="setMediaType('image')">Add Image</button>
                        </div>
                        <div class="media-preview" id="imagePreview"></div>
                        </div>
        
        
                        <div class="dropzone mb-4" id="videoDropzone">
                        <i class="fas fa-video mb-2 fa-2x text-success"></i><br>
                        Drag and drop video here, or click add video
                        <div class="mt-2">
                            <button class="btn btn-success btn-sm mt-2" data-bs-toggle="modal" data-bs-target="#mediaModal" onclick="setMediaType('video')">Add Video</button>
                        </div>
                        <div class="media-preview" id="videoPreview"></div>
                        </div>
        
        
                        <div class="form-section-title">Pricing</div>
                        <div class="mb-3 input-group">
                        <span class="input-group-text">$</span>
                        <input type="number" id="basePrice" class="form-control" placeholder="Type base price here..." min="0" step="1">
                        </div>
                    </div>
        
        
                    <div class="card p-4 mt-4">
                        <div class="form-section-title">Customer</div>
                        <div class="row g-2">
                        <div class="col-md-6">
                            <label class="form-label">Min people</label>
                            <input class="form-control" id="minPeople" placeholder="Min people" type="number" min="1" step="1">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Max people</label>
                            <input class="form-control" id="maxPeople" placeholder="Max people" type="number" min="1" step="1">
                        </div>
                        </div>
                    </div>
        
        
                    <div class="card p-4 mt-4">
                        <div class="form-section-title">Duration & Place</div>
                        <div class="row g-2">
                        <div class="col-md-6">
                            <label class="form-label">Duration</label>
                            <input class="form-control" id="duration" placeholder="Duration (days)" type="number" min="1" step="1">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Place</label>
                            <select id="place" class="form-select">
                              <option value="" disabled selected>Select a place</option>
                            </select>
        
                        </div>
                        </div>
                                                <div class="form-section-title mt-4">Tour Start Date & Repeat</div>
                                                <div class="row g-2">
                                                  <div class="col-md-6">
                                                      <label class="form-label">Start Date</label>
                                                      <input class="form-control" id="startDate" type="date" min="2025-07-15"/>
                                                  </div>
                                                  <div class="col-md-6">
                                                      <label class="form-label">Repeat Times</label>
                                                      <input class="form-control" id="repeatTimes" type="number" min="1" max="20" value="1" />
                                                      <small class="text-muted">Tour sẽ tự cập nhật ngày bắt đầu sau mỗi x ngày, tối đa số lần bạn chọn.</small>
                                                  </div>

                                                  <div class="col-md-6">
                                                      <label class="form-label">Repeat Cycle (days)</label>
                                                      <input class="form-control" id="repeatCycle" type="number" min="1" max="30" value="7" />
                                                      <small class="text-muted">Chu kỳ lặp ngày, ví dụ 1, 2, 7, ... (mặc định 7 ngày)</small>
                                                  </div>
                                                </div>

                    </div>
                    </div>
        
        
                    <div class="col-lg-3">
                    <div class="card p-4 mb-3">
                        <div class="form-section-title">Category</div>
                        <label class="form-label mt-2">Category Name</label>
                        <select id="categorySelect" class="form-select">
                          <option value="" disabled selected>Select a category</option>
                        </select>
        
                        <!-- Chọn Services -->
                        <div class="form-section-title mt-4">Services</div>
                        <select id="servicesSelect" class="form-select" multiple></select>

                        <!-- Chọn Activities -->
                        <div class="form-section-title mt-4">Activities</div>
                        <select id="activitiesSelect" class="form-select" multiple></select>

        
                    </div>

        
                    <div class="card p-4 mb-3">
                        <div class="form-section-title">
                        Status <span id="statusBadge" class="badge bg-success float-end">Draft</span>
                        </div>
                        <label class="form-label">Tour Status</label>
                        <select id="statusSelect" class="form-select" onchange="document.getElementById('statusBadge').textContent = this.value">
                        <option value="Draft">Draft</option>
                        <option value="Published">Published</option>
                        <option value="Pending Review">Pending Review</option>
                        <option value="Archived">Archived</option>
                        </select>
                    </div>
                    </div>
                </div>
        
        
                <div class="d-flex justify-content-between align-items-center mt-4">
                    <div>
                <span class="fw-semibold text-danger">Product Completion</span>
                <span id="completionBadge" class="badge bg-danger ms-1">0%</span>
                <div id="missingFieldsMsg" class="text-danger mt-1 small"></div>
                </div>
        
        
                <div class="button-group">
                  <button class="btn btn-outline-danger" onclick="location.reload()">Cancel</button>
                    <button class="btn btn-success" id="addTourBtn" disabled>+ Add Tour</button>

                    <button type="button" class="btn btn-primary" onclick="suggestTourWithAI()">
                        <i class="bi bi-robot"></i> AI Suggest
                      </button>

                  <button type="button" class="btn btn-info" onclick="openImageSuggestModal()">
                    <i class="bi bi-image"></i> AI Image
                  </button>

                  <button type="button" class="btn btn-warning" onclick="generateItineraryWithAI()">
                    <i class="bi bi-map"></i> AI Itinerary & Price
                  </button>

                  <button type="button" class="btn btn-excel" id="btnImportExcel">
                    <i class="bi bi-file-earmark-spreadsheet"></i> Import Excel
                  </button>

                  <input type="file" id="excelFileInput" accept=".xlsx" style="display:none" />
                </div>

            </div>
            <!-- AI Itinerary Result -->
            <div id="itineraryContainer" class="mt-3"></div>
          </div>
          `,
  },

  /* === 4. CATEGORIES === */
  categories: {
    title: "Categories",
    breadcrumbs: ["dashboard"],
    content: `
          <div class="container py-4">
              <div class="admin-card p-4">
                <!-- Thanh công cụ trên đầu: Search + 2 button dàn ngang -->
                <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
                  <!-- Search bên trái -->
                  <div class="flex-grow-1" style="min-width:220px; max-width:520px;">
                    <input
                      class="form-control-mint w-100"
                      type="text"
                      id="categorySearchInput" onkeyup="filterCategories()" placeholder="Search category..."
                    />
                  </div>
                  <!-- 2 nút bên phải -->
                  <div class="d-flex gap-2 flex-shrink-0">
                    <button class="btn-mint-filter" type="button">
                      <i class="bi bi-funnel"></i> Filters
                    </button>
                    <button
                      class="btn-mint-accent"
                      data-bs-toggle="modal"
                      data-bs-target="#catModal"
                    >
                      <i class="bi bi-plus"></i> Add Category
                    </button>
                  </div>
                </div>
            
                <!-- Table -->
                <div class="table-responsive-mint">
                  <table class="mint-table w-100" id="catTable">
                    <thead>
                      <tr>
                        <th style="width:32px"><input type="checkbox" /></th>
                        <th style="min-width:180px">Category</th>
                        <th style="min-width:120px">Status</th>
                        <th style="min-width:110px">Update</th>
                        <th style="min-width:110px">Added</th>
                        <th style="min-width:90px">Action</th>
                      </tr>
                    </thead>
                    <tbody id="categoryTableBody">
                      <!-- JS sẽ render dữ liệu vào đây -->
                    </tbody>
                  </table>
                </div>
            
                <!-- Pagination -->
                <div class="d-flex justify-content-between align-items-center mt-2 flex-wrap gap-2">
                  <div class="small text-muted">Showing 1-10 from 15</div>
                  <ul class="pagination-mint mb-0">
                    <li class="page-item-mint disabled"><span>&lt;</span></li>
                    <li class="page-item-mint active"><span>1</span></li>
                    <li class="page-item-mint"><span>2</span></li>
                    <li class="page-item-mint"><span>&gt;</span></li>
                  </ul>
                </div>
                </div>
              </div>
          </div>  
          
          <!-- Modal Add Category -->
          <div class="modal fade" id="catModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog">
              <div class="modal-content">
                <div class="modal-header">
                  <h5 class="modal-title">Add Category</h5>
                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                  <div class="mb-3">
                    <label class="form-label">Category Name</label>
                    <input type="text" class="form-control" id="newCategoryName" placeholder="Category name...">
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Description</label>
                    <input type="text" class="form-control" id="newCategoryDesc" placeholder="Description...">
                  </div>
                </div>
                <div class="modal-footer">
                  <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                  <button type="button" class="btn btn-primary" onclick="saveCategory()">Save</button>
                </div>
              </div>
            </div>
          </div>
          `,
  },

  /* === 5. PLACES === */
  places: {
    title: "Places",
    breadcrumbs: ["dashboard"],
    content: `
          <div class="container py-4">
              <div class="admin-card p-4">
                <!-- Thanh công cụ trên đầu: Search + Add button -->
                <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
                  <!-- Search bên trái -->
                  <div class="flex-grow-1" style="min-width:220px; max-width:520px;">
                    <input
                      class="form-control-mint w-100"
                      type="text"
                      id="placeSearchInput"
                      placeholder="Search places..."
                    />
                  </div>
                  <!-- Add button bên phải -->
                  <div class="d-flex gap-2 flex-shrink-0">
                    <button
                      class="btn btn-danger"
                      id="deleteSelectedPlacesBtn"
                      style="display: none;"
                      onclick="deleteSelectedPlaces()"
                    >
                      <i class="bi bi-trash"></i> Delete Selected
                    </button>
                    <button
                      class="btn-mint-accent"
                      data-bs-toggle="modal"
                      data-bs-target="#placeModal"
                      onclick="initPlaceModal()"
                    >
                      <i class="bi bi-plus"></i> Add Place
                    </button>
                  </div>
                </div>
            
                <!-- Table -->
                <div class="table-responsive-mint">
                  <table class="mint-table w-100" id="placeTable">
                    <thead>
                      <tr>
                        <th style="width:32px">
                          <input type="checkbox" id="selectAllPlaces" />
                        </th>
                        <th style="min-width:180px">Place Name</th>
                        <th style="min-width:200px">Description</th>
                        <th style="min-width:120px">Rating</th>
                        <th style="min-width:120px">GPS Coordinates</th>
                        <th style="min-width:90px">Actions</th>
                      </tr>
                    </thead>
                    <tbody id="placeTableBody">
                      <!-- JS sẽ render dữ liệu vào đây -->
                    </tbody>
                  </table>
                </div>
            
                <!-- Pagination -->
                <div class="d-flex justify-content-between align-items-center mt-2 flex-wrap gap-2">
                  <div class="small text-muted" id="placePaginationInfo">Showing 0-0 from 0</div>
                  <ul class="pagination-mint mb-0" id="placePagination">
                    <!-- JS sẽ render pagination -->
                  </ul>
                </div>
              </div>
            </div>

            <!-- Place Modal -->
            <div class="modal fade" id="placeModal" tabindex="-1" aria-labelledby="placeModalLabel" aria-hidden="true">
              <div class="modal-dialog modal-lg">
                <div class="modal-content">
                  <div class="modal-header">
                    <h5 class="modal-title" id="placeModalLabel">Add New Place</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                  </div>
                  <div class="modal-body">
                    <form id="placeForm">
                      <div class="row g-3">
                        <div class="col-12">
                          <label for="placeName" class="form-label">Place Name *</label>
                          <input type="text" class="form-control" id="placeName" required>
                        </div>
                        <div class="col-12">
                          <label for="placeDescription" class="form-label">Description</label>
                          <textarea class="form-control" id="placeDescription" rows="3"></textarea>
                        </div>
                        <div class="col-md-6">
                          <label for="placeImage" class="form-label">Image URL</label>
                          <input type="url" class="form-control" id="placeImage" placeholder="https://example.com/image.jpg">
                        </div>
                        <div class="col-md-6">
                          <label for="placeRating" class="form-label">Rating</label>
                          <input type="number" class="form-control" id="placeRating" min="0" max="5" step="0.1" value="5.0">
                        </div>
                        <div class="col-12">
                          <label for="placeGpsCoordinates" class="form-label">GPS Coordinates</label>
                          <div class="input-group">
                            <input type="text" class="form-control" id="placeGpsCoordinates" placeholder="10.123,103.456">
                            <button type="button" class="btn btn-outline-secondary" onclick="openMapModal()">Chọn từ bản đồ</button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-success" id="savePlaceBtn" onclick="savePlace()">Save Place</button>
                  </div>
                </div>
              </div>
            </div>
          `,
  },

  /* === 6. BOOKING === */
  booking: {
    title: "Booking",
    breadcrumbs: ["dashboard"],
    content: `
    <div class="container py-4">
      <div class="admin-card p-4">
        <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
          <div class="flex-grow-1" style="min-width:220px; max-width:520px;">
            <input class="form-control-mint w-100" type="text" id="bookingSearchInput" onkeyup="filterBookings()" placeholder="Search bookings..."/>
          </div>
        </div>

        <div class="table-responsive-mint">
          <table class="mint-table w-100" id="bookingTable">
            <thead>
              <tr>
                <th style="min-width:200px">Tour Name</th>
                <th style="min-width:150px">Start Date</th>
                <th style="min-width:150px">Created At</th>
                <th style="min-width:120px">Status</th>
                <th style="min-width:120px">Total Price</th>
                <th id="bookingActionHeader" style="min-width:90px">Actions</th>
              </tr>
            </thead>
            <tbody id="bookingTableBody"></tbody>
          </table>
        </div>

        <nav class="mt-4">
          <div id="bookingPaginationInfo" style="display:none;"></div>
          <ul class="pagination justify-content-center mb-0" id="bookingPagination"></ul>
        </nav>
      </div>
    </div>
  `
  },

  /* === 7. CUSTOMERS === */
  customers: {
    title: "Account List",
    breadcrumbs: ["dashboard"],
    content: `
          <div class="container-fluid py-4">
              <div class="admin-card p-4">
                  <h2 class="fw-bold text-success mb-1">Account List</h2>
                  <nav aria-label="breadcrumb">
                      <ol class="breadcrumb small">
                          <li class="breadcrumb-item">
                              <a class="text-decoration-none text-muted" href="#">Dashboard</a>
                          </li>
                          <li aria-current="page" class="breadcrumb-item active text-success">
                              Account List
                          </li>
                      </ol>
                  </nav>
                  <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
                      <div class="flex-grow-1" style="min-width: 220px; max-width: 520px">
                          <input class="form-control-mint w-100" id="searchInput" onkeyup="filterAccounts()" placeholder="Search account..." type="text"/>
                      </div>
                      <div class="d-flex gap-2 flex-shrink-0">
                          <button class="btn-mint-filter" type="button">
                              <i class="bi bi-funnel"></i> Filters
                          </button>
                          <button class="btn-mint-accent">
                              <i class="bi bi-plus"></i> Add Account
                          </button>
                      </div>
                  </div>

                  <!-- Tabs Navigation -->
                  <ul class="nav nav-tabs mb-4" id="accountTabs" role="tablist">
                      <li class="nav-item" role="presentation">
                          <button class="nav-link active fw-bold" id="users-tab" data-bs-toggle="tab" data-bs-target="#users-tab-pane" type="button" role="tab" aria-controls="users-tab-pane" aria-selected="true" style="color: #2b7a5e;">Users</button>
                      </li>
                      <li class="nav-item" role="presentation">
                          <button class="nav-link fw-bold" id="companies-tab" data-bs-toggle="tab" data-bs-target="#companies-tab-pane" type="button" role="tab" aria-controls="companies-tab-pane" aria-selected="false" style="color: #2b7a5e;">Tour Companies</button>
                      </li>
                  </ul>

                  <!-- Tabs Content -->
                  <div class="tab-content" id="accountTabsContent">
                      <!-- Users Tab -->
                      <div class="tab-pane fade show active" id="users-tab-pane" role="tabpanel" aria-labelledby="users-tab" tabindex="0">
                          <div class="table-responsive-mint">
                              <table class="mint-table w-100" id="userTable">
                                  <thead>
                                  <tr>
                                      <th style="width: 1%"><input type="checkbox"/></th>
                                      <th style="width: 1%">Role</th>
                                      <th style="width: 1%">User Name</th>
                                      <th style="width: 1%">Name</th>
                                      <th style="width: 1%">Gender</th>
                                      <th style="width: 1%">Phone Number</th>
                                      <th style="width: 1%">Address</th>
                                      <th style="width: 2%">Date of Birth</th>
                                      <th style="width: 1%">Status</th>
                                      <th style="width: 1%">Action</th>
                                  </tr>
                                  </thead>
                                  <tbody>
                                  <!-- JS render user rows here -->
                                  </tbody>
                              </table>
                          </div>
                      </div>

                      <!-- Companies Tab -->
                      <div class="tab-pane fade" id="companies-tab-pane" role="tabpanel" aria-labelledby="companies-tab" tabindex="0">
                          <div class="table-responsive-mint">
                              <table class="mint-table w-100" id="companyTable">
                                  <thead>
                                  <tr>
                                      <th style="width: 1%"><input type="checkbox"/></th>
                                      <th style="width: 1%">Role</th>
                                      <th style="width: 1%">Company Name</th>
                                      <th style="width: 1%">Contact Name</th>
                                      <th style="width: 1%">Email</th>
                                      <th style="width: 1%">Phone Number</th>
                                      <th style="width: 1%">Address</th>
                                      <th style="width: 2%">GG Drive Link</th>
                                      <th style="width: 1%">Status</th>
                                      <th style="width: 1%">Action</th>
                                  </tr>
                                  </thead>
                                  <tbody>
                                  <!-- JS render company rows here -->
                                  </tbody>
                              </table>
                          </div>
                      </div>
                  </div>

                  <div class="d-flex justify-content-between align-items-center mt-2 flex-wrap gap-2">
                      <div class="small text-muted">Showing results</div>
                  </div>
              </div>
          </div>
        `,
  },

  /* === 8. SELLERS === */
  seller: {
    title: "List Tour Wait Approve",
    breadcrumbs: ["dashboard"],
    content: `
          <div class="container-fluid py-4">
              <div class="admin-card p-4">
                <!-- Search + Filter/Add buttons -->
                <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
                  <!-- Search box bên trái -->
                  <div class="flex-grow-1" style="min-width:220px;max-width:520px;">
                    <input class="form-control-mint w-100" type="text" placeholder="Search tour..." id="sellerSearch" onkeyup="filterSellerTours()" />
                  </div>
                  <!-- 2 nút bên phải -->
                  <div class="d-flex gap-2 flex-shrink-0">
                    <button class="btn-mint-filter" type="button">
                      <i class="bi bi-funnel"></i> Filters
                    </button>
                    <button class="btn-mint-accent" id="btnAddSeller">
                      <i class="bi bi-plus"></i> Add Seller
                    </button>
                  </div>
                </div>
                <!-- Table -->
                <div class="table-responsive-mint">
                  <table class="mint-table w-100" id="sellerTable">
                    <thead>
                      <tr>
                        <th style="width:32px"><input type="checkbox"></th>
                        <th style="min-width:180px">Thumbnail</th>
                        <th style="min-width:140px">Tour Name</th>
                        <th style="min-width:120px">Sub-Company</th>
                        <th style="min-width:110px">Price</th>
                        <th style="min-width:100px">Place</th>
                        <th style="min-width:110px">Created At</th>
                        <th style="min-width:90px">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <!-- JS sẽ render seller rows ở đây -->
                    </tbody>
                  </table>
                </div>
                <!-- Pagination -->
                <div class="d-flex justify-content-between align-items-center mt-2 flex-wrap gap-2">
                  <div class="small text-muted">Showing 1-10 from 100</div>
                  <ul class="pagination-mint mb-0">
                    <li class="page-item-mint disabled"><span>&lt;</span></li>
                    <li class="page-item-mint active"><span>1</span></li>
                    <li class="page-item-mint"><span>2</span></li>
                    <li class="page-item-mint"><span>3</span></li>
                    <li class="page-item-mint"><span>4</span></li>
                    <li class="page-item-mint"><span>5</span></li>
                    <li class="page-item-mint"><span>...</span></li>
                    <li class="page-item-mint"><span>&gt;</span></li>
                  </ul>
                </div>
              </div>
          </div>
          `,
  },

  /* === 9. ANALYTICS === */
  analytics: {
    title: "Analytics",
    breadcrumbs: ["dashboard"],
    content: `
      <div class="container-fluid py-4">
        <!-- Bộ lọc Khoảng Thời Gian -->
        <div class="d-flex align-items-end gap-3 mb-4 flex-wrap">
          <div class="form-group">
            <label for="startDate" class="form-label text-muted small mb-1">Start Date</label>
            <input type="date" id="startDate" class="form-control form-control-sm" style="width: 140px; border-radius: 8px;" />
          </div>
          <div class="form-group">
            <label for="endDate" class="form-label text-muted small mb-1">End Date</label>
            <input type="date" id="endDate" class="form-control form-control-sm" style="width: 140px; border-radius: 8px;" />
          </div>
          <button id="btnFilter" class="btn btn-primary btn-sm mb-1 px-4" style="border-radius: 8px; font-weight: 500;">Apply</button>
        </div>
        
        <!-- === KPI Cards === -->
        <div class="row row-cols-1 row-cols-md-3 row-cols-lg-6 g-3 mb-4">
          <!-- Active Tours -->
          <div class="col">
            <div class="card-kpi h-100">
              <div class="icon-wrap bg-tour"><i class="bi bi-compass"></i></div>
              <div class="kpi-body">
                <span class="kpi-title">Active Tours</span>
                <h4 class="kpi-number" id="activeToursCount"><span class="kpi-value">0</span></h4>
              </div>
              <span class="badge-growth bg-secondary-subtle text-secondary">Total active tours</span>
            </div>
          </div>
          <!-- Total Bookings -->
          <div class="col">
            <div class="card-kpi h-100">
              <div class="icon-wrap bg-booking"><i class="bi bi-calendar-check"></i></div>
              <div class="kpi-body">
                <span class="kpi-title">Total Bookings</span>
                <h4 class="kpi-number" id="totalBookingsCount"><span class="kpi-value">0</span></h4>
              </div>
              <span class="badge-growth bg-success-subtle text-success"><i class="bi bi-arrow-up-short"></i> 12.5%</span>
            </div>
          </div>
          <!-- Total Revenue -->
          <div class="col">
            <div class="card-kpi h-100">
              <div class="icon-wrap bg-revenue"><i class="bi bi-wallet2"></i></div>
              <div class="kpi-body">
                <span class="kpi-title">Total Revenue (VND)</span>
                <h4 class="kpi-number" id="totalRevenueCount"><span class="kpi-value">0 đ</span></h4>
              </div>
              <span class="badge-growth bg-success-subtle text-success"><i class="bi bi-arrow-up-short"></i> 18.3%</span>
            </div>
          </div>
          <!-- Avg. Revenue / Booking -->
          <div class="col">
            <div class="card-kpi h-100">
              <div class="icon-wrap bg-customer"><i class="bi bi-pie-chart"></i></div>
              <div class="kpi-body">
                <span class="kpi-title">Avg. Revenue / Booking</span>
                <h4 class="kpi-number" id="avgRevenueCount"><span class="kpi-value">0 đ</span></h4>
              </div>
              <span class="badge-growth bg-success-subtle text-success"><i class="bi bi-arrow-up-short"></i> 5.2%</span>
            </div>
          </div>
          <!-- Companies -->
          <div class="col">
            <div class="card-kpi h-100">
              <div class="icon-wrap bg-company"><i class="bi bi-building"></i></div>
              <div class="kpi-body">
                <span class="kpi-title">Companies</span>
                <h4 class="kpi-number" id="companiesCount"><span class="kpi-value">0</span></h4>
              </div>
              <span class="badge-growth bg-secondary-subtle text-secondary">Active companies</span>
            </div>
          </div>
          <!-- New Bookings -->
          <div class="col">
            <div class="card-kpi h-100">
              <div class="icon-wrap bg-booking"><i class="bi bi-person-plus"></i></div>
              <div class="kpi-body">
                <span class="kpi-title">New Bookings</span>
                <h4 class="kpi-number" id="newBookingsCount"><span class="kpi-value">0</span></h4>
              </div>
              <span class="badge-growth bg-success-subtle text-success"><i class="bi bi-arrow-up-short"></i> 8.7%</span>
            </div>
          </div>
        </div>

        <!-- === Main Charts Layout === -->
        <div class="row g-4 mb-4">
          <!-- Top Booked Tours -->
          <div class="col-lg-5">
            <div class="card-glass p-4 h-100 shadow-sm">
              <h5 class="fw-semibold mb-4 fs-6">Top Booked Tours</h5>
              <div class="table-responsive">
                <table class="modern-table w-100" id="topBookedToursTable">
                  <thead>
                    <tr>
                      <th>Tour Name</th>
                      <th class="text-end">Bookings</th>
                    </tr>
                  </thead>
                  <tbody id="topBookedToursTbody">
                    <!-- JS sẽ đổ data vào đây -->
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <!-- Revenue by Day Chart -->
          <div class="col-lg-7">
            <div class="card-glass p-4 h-100 shadow-sm d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <h5 class="fw-semibold mb-1 fs-6">Revenue by Day</h5>
                  <span class="text-muted small">Revenue (VND)</span>
                </div>
                <div class="btn-group" role="group">
                  <button type="button" class="btn btn-sm btn-outline-success active" style="font-size: 0.75rem;">Day</button>
                  <button type="button" class="btn btn-sm btn-outline-secondary" style="font-size: 0.75rem;">Month</button>
                  <button type="button" class="btn btn-sm btn-outline-secondary" style="font-size: 0.75rem;">Year</button>
                </div>
              </div>
              <div class="flex-grow-1" style="min-height: 250px; position: relative;">
                <canvas id="systemDayChart"></canvas>
              </div>
            </div>
          </div>
        </div>

        <!-- === Revenue Details Table === -->
        <div class="card-glass p-4 shadow-sm">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h5 class="fw-semibold mb-0 fs-6">Revenue Details</h5>
            <button class="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2">
              <i class="bi bi-eye"></i> See All
            </button>
          </div>
          <div class="table-responsive">
            <table class="modern-table w-100" id="systemRevenueDayTable">
              <thead>
                <tr>
                  <th style="width: 25%;">Date</th>
                  <th style="width: 35%;">Company</th>
                  <th style="width: 40%;">Revenue (VND)</th>
                </tr>
              </thead>
              <tbody id="systemTbodyDay">
                <!-- JS sẽ đổ data vào đây -->
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `,
  },

  /* === 10. ADD PROMOTION === */
  addPromotion: {
    title: "Add Promotion",
    breadcrumbs: ["dashboard", "promotionList"],
    content: `
      <div class="container-fluid px-4 py-4">
        <div class="row">
          <div >
            <div class="card p-4">
              <div class="form-section-title">Promotion Information</div>
              <input type="text" id="promotionCode" class="form-control mb-3" placeholder="Promotion code...">
              <textarea id="promotionDescription" class="form-control mb-3" rows="2" placeholder="Description..."></textarea>
              <div class="row g-2 mb-3">
                <div class="col-md-6">
                  <label class="form-label">Quantity</label>
                  <input class="form-control" id="promotionQuantity" type="number" min="1" placeholder="Quantity">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Min Purchase</label>
                  <input class="form-control" id="promotionMinPurchase" type="number" min="0" placeholder="Min purchase value">
                </div>
              </div>
              <div class="row g-2 mb-3">
                <div class="col-md-6">
                  <label class="form-label">Discount (%)</label>
                  <input class="form-control" id="promotionDiscountPercent" type="number" min="1" max="100" placeholder="e.g. 10">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Min Purchase Description</label>
                  <input class="form-control" id="promotionMinPurchaseDescription" type="text" placeholder="Min Purchase Description">
                </div>
              </div>
              <div class="row g-2 mb-3">
                <div class="col-md-6">
                  <label class="form-label">Start Time</label>
                  <input class="form-control" id="promotionStartTime" type="date">
                </div>
                <div class="col-md-6">
                  <label class="form-label">End Time</label>
                  <input class="form-control" id="promotionEndTime" type="date">
                </div>
              </div>
              <div class="mb-3"></div>
                <label class="form-label">Apply to Tours</label>
                <div class="d-flex gap-2 mb-2">
                  <button type="button" class="btn btn-outline-primary btn-sm" id="addAllToursBtn">
                    <i class="bi bi-plus-circle me-1"></i>Add All Tours
                  </button>
                  <button type="button" class="btn btn-outline-danger btn-sm" id="clearAllToursBtn">
                    <i class="bi bi-x-circle me-1"></i>Clear All
                  </button>
                </div>
                <select id="promotionTourIds" class="form-select" multiple>
                <option value=""> Select Tour </option>
</select>
              </div>
            </div>
            <div class="d-flex justify-content-between align-items-center mt-4">
              <div>
                <span class="fw-semibold text-danger">Promotion Completion</span>
                <span id="promotionCompletionBadge" class="badge bg-danger ms-1">0%</span>
                <div id="promotionMissingFieldsMsg" class="text-danger mt-1 small"></div>
              </div>
              <div>
                <button class="btn btn-outline-danger">Cancel</button>
                <button class="btn btn-success" id="addPromotionBtn" disabled>+ Add Promotion</button>
                <button type="button" class="btn btn-excel" id="btnImportPromotionExcel">
                  <i class="bi bi-file-earmark-spreadsheet"></i> Import Excel
                </button>
                <input type="file" id="promotionExcelInput" accept=".xlsx" style="display:none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  },

  /* === 11. PROMOTION LIST === */

  reports: {
    title: "Report Management",
    breadcrumbs: ["dashboard"],
    content: `
      <div class="container-fluid py-4">
        <div class="card-glass p-4 shadow-sm">
          <h4 class="fw-bold text-danger mb-4"><i class="bi bi-flag-fill me-2"></i> Tour Reports</h4>
          <div class="table-responsive">
            <table class="modern-table w-100 table-hover" id="reportsTable">
              <thead class="table-light">
                <tr>
                  <th>#</th>
                  <th>Reported Tour</th>
                  <th>Reporter</th>
                  <th>Reason</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="reportsTbody">
                <tr><td colspan="7" class="text-center text-muted">Loading reports...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `
  },

  promotionList: {
    title: "Promotion List",
    breadcrumbs: ["dashboard"],
    content: `         
          <div class="container py-4">
            <!-- Các button, search box đặt ở đây -->
            <div class="d-flex mb-3 align-items-center flex-wrap gap-3 justify-content-between">
              <!-- Search box bên trái -->
              <div class="flex-grow-1" style="min-width:240px;max-width:520px;">
                <input class="form-control-mint w-100" type="text" placeholder="Search promotion. . ." />
              </div>
              <!-- 2 nút bên phải -->
              <div class="d-flex gap-3 flex-shrink-0">
                <button class="btn-mint-filter" type="button">
                  <i class="bi bi-funnel"></i> Filters
                </button>
                <button class="btn-mint-accent" type="button"
                        onclick="loadPage('addPromotion')">
                  <i class="bi bi-plus"></i> Add Promotion
                </button>
                <button id="btnDeleteSelectedPromotions" class="btn btn-danger" type="button">
                    <i class="bi bi-trash me-1"></i> Delete Selected
                </button>
              </div>
            </div>
        
            <!-- Đây là div cũ giữ nguyên để render JS vào -->
            <div id="promotionListBody" style="max-width: 1200px; margin: 0 auto;"></div>
          </div>
          `,
  },
};

function loadPage(pageKey) {
  const page = pages[pageKey];
  if (!page) {
    document.getElementById("mainContent").innerHTML =
      "<h2>Page not found</h2>";
    return;
  }

  // --- ACTIVE NAV-LINK ---
  document
    .querySelectorAll(".sidebar .nav-link")
    .forEach((link) => link.classList.remove("active"));
  const linkId = pageKey + "Link";
  const activeLink = document.getElementById(linkId);
  if (activeLink) activeLink.classList.add("active");

  // Nếu là trang con của "Tour", mở submenu và active luôn menu cha
  const tourPages = ["tourList", "addTour"];
  if (tourPages.includes(pageKey)) {
    document.getElementById("tourMenuLink")?.classList.add("active");
    const submenu = document.getElementById("tourSubmenu");
    if (submenu && !submenu.classList.contains("show")) {
      new bootstrap.Collapse(submenu, { toggle: true });
    }
  } else {
    const submenu = document.getElementById("tourSubmenu");
    if (submenu && submenu.classList.contains("show")) {
      new bootstrap.Collapse(submenu, { toggle: true });
    }
    document.getElementById("tourMenuLink")?.classList.remove("active");
  }

  // Nếu là trang con của "Promotion", mở submenu và active luôn menu cha
  const promotionPages = ["promotionList", "addPromotion"];
  if (promotionPages.includes(pageKey)) {
    document.getElementById("promotionMenuLink")?.classList.add("active");
    const submenu = document.getElementById("promotionSubmenu");
    if (submenu && !submenu.classList.contains("show")) {
      new bootstrap.Collapse(submenu, { toggle: true });
    }
  } else {
    const submenu = document.getElementById("promotionSubmenu");
    if (submenu && submenu.classList.contains("show")) {
      new bootstrap.Collapse(submenu, { toggle: true });
    }
    document.getElementById("promotionMenuLink")?.classList.remove("active");
  }

  // --- HIỂN THỊ NỘI DUNG ---
  const token = localStorage.getItem("accessToken");
  const payload = token ? parseJwt(token) || {} : {};
  const role = payload.role ? payload.role.toLowerCase() : "";
  const roleGreeting = role === "sub_company" ? "Tour Company" : (role === "admin" ? "Admin" : (role || "User"));
  
  let greetingHtml = `
      <div class="welcome-banner mb-4" id="welcomeBanner">
        <div class="welcome-text">
          <h2>👋 Xin chào, <span id="welcomeUserName">${roleGreeting}</span>!</h2>
          <p>Chúc bạn một ngày làm việc hiệu quả. Cùng quản lý và phát triển những hành trình tuyệt vời!</p>
        </div>
        <div class="welcome-illustration">
          <svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:rgba(255,255,255,0);"/>
                <stop offset="100%" style="stop-color:rgba(255,255,255,0.1);"/>
              </linearGradient>
            </defs>
            <circle cx="320" cy="30" r="20" fill="#f0c040" opacity="0.9"/>
            <circle cx="320" cy="30" r="26" fill="#f0c040" opacity="0.2"/>
            <polygon points="180,120 240,40 300,120" fill="#3a8f6e" opacity="0.7"/>
            <polygon points="240,120 310,30 380,120" fill="#2b6b50" opacity="0.8"/>
            <polygon points="140,120 200,55 260,120" fill="#4daa80" opacity="0.6"/>
            <polygon points="160,120 168,80 176,120" fill="#2b6b50"/>
            <polygon points="340,120 348,75 356,120" fill="#3a8f6e"/>
            <polygon points="360,120 366,85 372,120" fill="#2b6b50"/>
            <ellipse cx="100" cy="30" rx="30" ry="12" fill="white" opacity="0.5"/>
            <ellipse cx="250" cy="20" rx="20" ry="8" fill="white" opacity="0.4"/>
          </svg>
        </div>
        <button class="welcome-close" onclick="this.parentElement.style.display='none'">
          <i class="fas fa-times"></i>
        </button>
      </div>
  `;

  // Prevent double banner if page.content contains one, but we removed it from dashboard
  // Analytics and others don't have it natively.

  const breadcrumbHtml = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h2 class="fw-bold text-success mb-1">${page.title}</h2>
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb small">
            ${page.breadcrumbs
      .map(
        (crumb) => `
              <li class="breadcrumb-item">
                <a href="javascript:void(0)" onclick="loadPage('${crumb}')"
                   class="text-decoration-none text-muted">${pages[crumb].title}</a>
              </li>`
      )
      .join("")}
            <li class="breadcrumb-item active text-success" aria-current="page">${page.title
    }</li>
          </ol>
        </nav>
      </div>
    </div>`;

  document.getElementById("mainContent").innerHTML =
    "<div class='container-fluid px-4 pt-4 pb-0'>" + greetingHtml + breadcrumbHtml + "</div>" + page.content;
  if (pageKey === "seller") {
    setTimeout(loadDraftToursForSeller, 0);
  }

  // Load các trang đặc biệt
  if (pageKey === "dashboard") {
    setTimeout(() => initDashboardOverview(), 0);
  } else if (pageKey === "addTour") {
    setTimeout(() => initAddTourPage(), 0);
  } else if (pageKey === "tourList") {
    // 1️⃣ Load và render bảng
    loadTourList();

    // 2️⃣ Gắn listener cho nút Delete Selected
    setTimeout(() => {
      const delBtn = document.getElementById("btnDeleteSelected");
      if (!delBtn) return;

      delBtn.addEventListener("click", async () => {
        const checked = document.querySelectorAll(
          '#tourListBody tbody input[type="checkbox"]:checked'
        );
        const ids = Array.from(checked).map((cb) => cb.getAttribute("data-id"));

        if (ids.length === 0) {
          Swal.fire({
            icon: 'warning',
            title: 'Chú ý',
            text: 'Vui lòng chọn ít nhất 1 tour để xóa.'
          });
          return;
        }

        const result = await Swal.fire({
          title: 'Xác nhận xóa',
          text: `Bạn có chắc muốn xóa ${ids.length} tour đã chọn?`,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#d33',
          cancelButtonColor: '#3085d6',
          confirmButtonText: 'Có, xóa chúng!',
          cancelButtonText: 'Hủy'
        });

        if (!result.isConfirmed) return;

        const token = localStorage.getItem("accessToken");
        let success = 0,
          fail = 0;
        await Promise.all(
          ids.map(async (id) => {
            try {
              const res = await fetch(`/tourify/api/tours/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
              });
              res.ok ? success++ : fail++;
            } catch {
              fail++;
            }
          })
        );

        Swal.fire({
          icon: fail === 0 ? 'success' : 'warning',
          title: 'Kết quả',
          text: `Xóa thành công ${success} tour${fail ? `, thất bại ${fail}` : ""}.`
        });
        loadTourList();
      });
    }, 0);

    // 3️⃣ Gắn listener cho nút Add Tour
    const btn = document.querySelector(".btn-mint-accent");
    if (btn) {
      btn.addEventListener("click", () => loadPage("addTour"));
    }
  } else if (pageKey === "promotionList") {
    // 1️⃣ Load và render bảng promotion
    loadPromotionList();

    // 2️⃣ Gắn listener cho nút Delete Selected Promotions
    setTimeout(() => {
      const delBtn = document.getElementById("btnDeleteSelectedPromotions");
      if (!delBtn) return;

      delBtn.addEventListener("click", async () => {
        const checked = document.querySelectorAll(
          '#promotionListBody tbody input[type="checkbox"]:checked'
        );
        const ids = Array.from(checked).map((cb) => cb.getAttribute("data-id"));

        // Sử dụng hàm mới để xóa nhiều promotion
        await deleteMultiplePromotions(ids);
      });
    }, 0);

    // 3️⃣ Gắn listener cho nút Add Promotion
    const btn = document.querySelector(".btn-mint-accent");
    if (btn) {
      btn.addEventListener("click", () => loadPage("addPromotion"));
    }
  } else if (pageKey === "customers") {
    // ← Thêm block này
    // sau khi HTML inject xong, khởi tạo trang Customers
    setTimeout(() => initCustomersPage(), 0);
  } else if (pageKey === "analytics") {
    initAnalyticsPage();
  } else if (pageKey === "places") {
    // Khởi tạo trang Places
    setTimeout(() => initPlacesPage(), 0);
  } else if (pageKey === "categories") {
    setTimeout(() => initCategoriesPage(), 0);
  } else if (pageKey === "booking"){
    setTimeout( () => initBookingsPage(), 0);
  } else if (pageKey === "reports") {
    setTimeout(() => initReportsPage(), 0);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const role = getUserRole();
  setupRoleBasedUI(role);

  // Set default page based on role
  if (role === 'admin') {
    loadPage("dashboard");
  } else {
    loadPage("dashboard"); // SubCompany also has dashboard KPI now, or tourList
  }

  // Load avatar cho navbar ngay khi trang load
  loadUserAvatarForNavbar();

  const submenu = document.getElementById("tourSubmenu");
  const icon = document.querySelector("#tourToggle .toggle-icon");

  if (submenu && icon) {
    submenu.addEventListener("show.bs.collapse", () => {
      icon.classList.remove("fa-chevron-down");
      icon.classList.add("fa-chevron-up");
    });

    submenu.addEventListener("hide.bs.collapse", () => {
      icon.classList.remove("fa-chevron-up");
      icon.classList.add("fa-chevron-down");
    });
  }
});

function getUserRole() {
  const token = localStorage.getItem("accessToken");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role ? payload.role.toLowerCase() : null;
  } catch (e) {
    return null;
  }
}

function setupRoleBasedUI(role) {
  if (role === 'sub_company') {
    // Hide Admin-only menus
    const adminMenus = ['categoriesLink', 'placesLink', 'customersLink', 'sellerLink', 'reportsLink'];
    adminMenus.forEach(id => {
      const link = document.getElementById(id);
      if (link && link.parentElement) {
        link.parentElement.style.display = 'none';
      }
    });
  } else if (role === 'admin') {
    // Hide Sub-Company only menus
    const subCompanyMenus = ['addTourLink', 'addPromotionLink'];
    subCompanyMenus.forEach(id => {
      const link = document.getElementById(id);
      if (link && link.parentElement) {
        link.parentElement.style.display = 'none';
      }
    });
  }
}

// Đảm bảo avatar được load sau khi trang load hoàn toàn
window.addEventListener("load", function () {
  // Kiểm tra và load lại avatar nếu cần
  setTimeout(() => {
    if (!isAvatarLoaded()) {
      loadUserAvatarForNavbar();
    }
  }, 500);
});

function setMediaType(type) {
  currentMediaType = type;
  document.getElementById("mediaModalLabel").textContent =
    type === "image" ? "Add Image" : "Add Video";
  document.getElementById("mediaUrlInput").value = "";
  document.getElementById("mediaFileInput").value = "";
}

function addMedia() {
  const url = document.getElementById("mediaUrlInput").value.trim();
  const fileInput = document.getElementById("mediaFileInput");
  const preview = document.getElementById(
    currentMediaType === "image" ? "imagePreview" : "videoPreview"
  );

  let mediaHTML = "";
  if (url) {
    mediaHTML =
      currentMediaType === "image"
        ? `<a href="${url}" target="_blank"><img src="${url}"  alt=""/></a>`
        : `<a href="${url}" target="_blank"><video src="${url}" controls muted></video></a>`;
  } else if (fileInput.files.length > 0) {
    const fileURL = URL.createObjectURL(fileInput.files[0]);
    mediaHTML =
      currentMediaType === "image"
        ? `<a href="${fileURL}" target="_blank"><img src="${fileURL}"  alt=""/></a>`
        : `<a href="${fileURL}" target="_blank"><video src="${fileURL}" controls muted></video></a>`;
  }

  // ✅ THÊM Ở ĐÂY
  if (mediaHTML) {
    preview.insertAdjacentHTML("beforeend", mediaHTML);
    calculateCompletion(); // ✅ Thêm dòng này để cập nhật phần trăm hoàn thành
  }

  bootstrap.Modal.getInstance(document.getElementById("mediaModal")).hide();
}

function isMediaValid() {
  const imageCount = document.querySelectorAll("#imagePreview img").length;
  const videoCount = document.querySelectorAll("#videoPreview video").length;
  return {
    valid: imageCount > 0 || videoCount > 0, // ✅ Chỉ cần 1 trong 2
    missing:
      imageCount === 0 && videoCount === 0
        ? [{ label: "Image or Video", scrollTo: "#imageDropzone" }]
        : [],
  };
}

function calculateCompletion() {
  let filled = 0;
  const missingFields = [];

  requiredFields.forEach(({ selector, label }) => {
    const el = document.querySelector(selector);
    if (el && el.value.trim() !== "") {
      filled++;
    } else {
      missingFields.push({ label, scrollTo: selector });
    }
  });

  const media = isMediaValid();
  if (media.valid) {
    filled++;
  } else {
    missingFields.push(...media.missing);
  }

  const totalFields = requiredFields.length + 1;
  const percent = Math.round((filled / totalFields) * 100);

  const badge = document.getElementById("completionBadge");
  badge.innerText = `${percent}%`;
  badge.className = "badge ms-1 bg-" + (percent < 100 ? "danger" : "success");

  document.getElementById("addTourBtn").disabled = percent < 100;

  const msg = document.getElementById("missingFieldsMsg");
  if (missingFields.length > 0) {
    msg.innerHTML =
      "⚠️ Missing: " +
      missingFields
        .map(
          ({ label, scrollTo }) =>
            `<a href="javascript:void(0)" onclick="scrollToElement('${scrollTo}')" class="text-danger fw-semibold text-decoration-underline me-1">${label}</a>`
        )
        .join(", ");
  } else {
    msg.innerHTML = "";
  }
}

function scrollToElement(selector) {
  const el = document.querySelector(selector);
  if (el) {
    // Scroll with center alignment
    el.scrollIntoView({ behavior: "smooth", block: "center" });

    // Add flashing red border
    el.classList.add("border", "border-3", "border-danger", "rounded");

    // Optional focus
    if (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) {
      el.focus({ preventScroll: true });
    }

    // Remove after 2.5 seconds
    setTimeout(() => {
      el.classList.remove("border", "border-3", "border-danger", "rounded");
    }, 2500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  requiredFields.forEach(({ selector }) => {
    const el = document.querySelector(selector);
    if (el) {
      el.addEventListener("input", calculateCompletion);
      el.addEventListener("change", calculateCompletion);
    }
  });

  // Live watch for media zone
  observeMediaZone(document.querySelector("#imageDropzone"));
  observeMediaZone(document.querySelector("#videoDropzone"));

  calculateCompletion(); // Initial
});

function initAddTourPage() {
  // Gọi load data cho category & place mỗi lần vào Add Tour
  loadPlacesAndCategories();
  loadServicesAndActivities();
  // //Code P thêm
  // $("#categorySelect").select2({
  //     placeholder: "Select a category",
  //     width: "100%"
  // });
  // Select2 chỉ setup cho status ở đây
  // $("#statusSelect").select2({
  //     placeholder: "Select an option",
  //     width: "100%",
  //     allowClear: true
  // });

  if (typeof $.fn.select2 === "function" && $("#categorySelect").length) {
    $("#categorySelect").select2({
      placeholder: "Select a category",
      width: "100%",
    });
  }
  // Select2 chỉ setup cho status ở đây
  if (typeof $.fn.select2 === "function" && $("#statusSelect").length) {
    $("#statusSelect").select2({
      placeholder: "Select an option",
      width: "100%",
      allowClear: true,
    });
  }

  if (typeof $ !== "undefined") {
    $("#statusSelect").on("change", function () {
      const selected = $(this).val();
      $("#statusBadge").text(selected);
    });

    $("#categorySelect, #place").on("change", function () {
      calculateCompletion();
    });
  }

  requiredFields.forEach(({ selector }) => {
    const el = document.querySelector(selector);
    if (el) {
      el.addEventListener("input", calculateCompletion);
      el.addEventListener("change", calculateCompletion);
    }
  });

  observeMediaZone(document.querySelector("#imageDropzone"));
  observeMediaZone(document.querySelector("#videoDropzone"));

  setTimeout(() => {
    if (
      document.getElementById("completionBadge") &&
      document.getElementById("missingFieldsMsg")
    ) {
      calculateCompletion();
    }
  }, 100);
  // Gán lại sự kiện click cho nút Add Tour mỗi lần vào trang này
  const addBtn = document.getElementById("addTourBtn");
  if (addBtn) {
    // Kiểm tra xem hàm handleAddTour có tồn tại không
    if (typeof handleAddTour === "function") {
      addBtn.onclick = handleAddTour; // handleAddTour là hàm submit tour (async function ở addTour.js hoặc trong cùng file)
    } else {
      console.warn(
        "handleAddTour function is not available. Make sure addTour.js is loaded."
      );
    }
  }
  attachExcelImportEvents();
}

function observeMediaZone(zone) {
  if (!zone) return;
  const observer = new MutationObserver(calculateCompletion);
  observer.observe(zone, { childList: true, subtree: true });
}

async function loadTourList() {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    alert("Bạn chưa đăng nhập.");
    return;
  }

  try {
    const res = await fetch("/tourify/api/tours/my-tours", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await res.json();
    if (res.ok && result.code === 1000) {
      toursData = result.result || []; // ✅ lưu dữ liệu vào biến toàn cục
      currentPage = 1;
      renderTourList(); // ✅ gọi hàm mới (không truyền biến)
    } else {
      document.getElementById("mainContent").innerHTML =
        "<div class='alert alert-warning'>Không có tour nào được tìm thấy.</div>";
    }
  } catch (error) {
    console.error("❌ Lỗi khi lấy danh sách tour:", error);
    document.getElementById("mainContent").innerHTML =
      "<div class='alert alert-danger'>Không thể kết nối máy chủ.</div>";
  }
}

function statusBadge(status) {
  switch ((status || "").toUpperCase()) {
    case "PUBLISHED":
      return `<span class="badge bg-success-subtle text-success">Published</span>`;
    case "ACTIVE":
      return `<span class="badge bg-success-subtle text-success">Active</span>`;
    case "DRAFT":
      return `<span class="badge bg-secondary-subtle text-secondary">Draft</span>`;
    case "LOW_STOCK":
      return `<span class="badge bg-warning-subtle text-warning">Low Stock</span>`;
    case "OUT_OF_STOCK":
      return `<span class="badge bg-danger-subtle text-danger">Out of Stock</span>`;
    case "ARCHIVED":
      return `<span class="badge bg-light text-dark">Archived</span>`;
    case "REJECTED":
      return `<span class="badge bg-danger-subtle text-danger">Rejected</span>`;
    default:
      return `<span class="badge bg-light text-dark">${status}</span>`;
  }
}

function sortBy(field) {
  // toggle nếu click lại cùng field
  if (sortField === field) {
    sortDir = sortDir === "asc" ? "desc" : "asc";
  } else {
    sortField = field;
    sortDir = "asc";
  }
  // sắp xếp toursData
  toursData.sort((a, b) => {
    let va = a[field],
      vb = b[field];
    if (field === "price") {
      va = Number(a.price) || 0;
      vb = Number(b.price) || 0;
    } else {
      va = (va || "").toString().toLowerCase();
      vb = (vb || "").toString().toLowerCase();
    }
    if (va < vb) return sortDir === "asc" ? -1 : 1;
    if (va > vb) return sortDir === "asc" ? 1 : -1;
    return 0;
  });
  currentPage = 1;
  renderTourList();
}

function renderTourList() {
  const body = document.getElementById("tourListBody");
  if (!body) return;

  body.innerHTML = "";

  // Build table
  const table = document.createElement("table");
  table.className = "table table-hover table-modern mb-0 w-100 align-middle";
  table.innerHTML = `
    <thead class="table-success text-nowrap">
      <tr>
            <th style="width:36px"><input type="checkbox" id="chkAll"></th>

            <th style="min-width:200px; cursor:pointer"
                onclick="sortBy('tourName')">
              Tour <i id="icon-tourName" class="bi"></i>
            </th>

            <th style="min-width:95px">ID</th>

            <th style="min-width:120px; cursor:pointer"
                onclick="sortBy('categoryName')">
              Category <i id="icon-categoryName" class="bi"></i>
            </th>

            <th style="min-width:110px; cursor:pointer"
                onclick="sortBy('price')">
              Price <i id="icon-price" class="bi"></i>
            </th>
        <th style="min-width:90px">Status</th>
        <th style="min-width:110px">Created By</th>
        <th class="text-center" style="width:90px">Action</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  body.appendChild(table);

  const tbody = table.querySelector("tbody");
  if (!Array.isArray(toursData) || toursData.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center py-4">
          <div class="alert alert-warning mb-0">Chưa có tour nào.</div>
        </td>
      </tr>
    `;
    renderPagination();
    return;
  }

  // Paging
  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const list = toursData.slice(start, end);

  // Use DocumentFragment for performance
  const frag = document.createDocumentFragment();

  for (const tour of list) {
    const thumb =
      tour.thumbnail || "https://via.placeholder.com/40x40?text=IMG";
    const price = (Number(tour.price) || 0).toLocaleString("vi-VN") + " ₫";
    const category = tour.categoryName || "-";
    const regs =
      typeof tour.bookedCustomerCount === "number" &&
        !isNaN(tour.bookedCustomerCount)
        ? tour.bookedCustomerCount
        : Number(tour.bookedCustomerCount) || 0;
    const creator = tour.createdByUserName || "-";
    const regText = `${regs} người đăng ký`;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="checkbox" data-id="${tour.tourId}"></td>
      <td>
        <div class="d-flex align-items-center gap-2">
          <img
            src="${thumb}"
            class="rounded"
            width="40"
            height="40"
            style="object-fit:cover; border:1.5px solid #ddd;"
          />
          <div>
            <div
              class="fw-semibold lh-sm mb-1"
              style="font-size:1.04rem;"
            >${tour.tourName || "-"}</div>
            <span
              class="text-muted small"
              style="font-size:0.97em;"
            >${regText}</span>
          </div>
        </div>
      </td>
      <td class="align-middle text-break">${tour.tourId}</td>
      <td class="align-middle">${category}</td>
      <td class="align-middle text-success fw-semibold">${price}</td>
      <td class="align-middle">${statusBadge(tour.status)}</td>
      <td class="align-middle">${creator}</td>
      <td class="align-middle text-center">
        <i
          class="bi bi-eye text-success me-2"
          title="View"
          onclick="viewTour('${tour.tourId}')"
        ></i>
        <i
          class="bi bi-pencil text-warning me-2"
          title="Edit"
          onclick="editTour('${tour.tourId}')"
        ></i>
        <i
          class="bi bi-trash text-danger"
          title="Delete"
          onclick="deleteTour('${tour.tourId}')"
        ></i>
      </td>
    `;
    frag.appendChild(tr);
  }

  tbody.appendChild(frag);
  // ⚙️ cập nhật icon mũi tên
  ["tourName", "categoryName", "price"].forEach((field) => {
    const icon = document.getElementById(`icon-${field}`);
    if (!icon) return;
    icon.className = "bi"; // reset classes
    if (sortField === field) {
      icon.classList.add(
        sortDir === "asc" ? "bi-caret-up-fill" : "bi-caret-down-fill"
      );
    } else {
      icon.classList.add("bi-caret-down");
    }
  });

  // === Select All Checkbox ===
  const chkAll = table.querySelector("#chkAll");
  if (chkAll) {
    chkAll.addEventListener("change", function () {
      const isChecked = this.checked;
      // đánh dấu hoặc bỏ đánh dấu tất cả các checkbox trong tbody
      table.querySelectorAll('tbody input[type="checkbox"]').forEach((cb) => {
        cb.checked = isChecked;
      });
    });
  }
  renderPagination();
}

function viewTour(tourId) {
  window.location.href = `/tourify/tourDetailDashboard?id=${tourId}`;
}

async function deleteTour(tourId) {
  const result = await showConfirmDialog({
    title: 'Xác nhận xóa',
    text: 'Bạn có chắc muốn xóa tour này?',
    confirmButtonText: 'Có, xóa nó!'
  });

  if (!result.isConfirmed) return;

  const token = localStorage.getItem("accessToken");

  try {
    const res = await fetch(`/tourify/api/tours/${tourId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const result = await res.json();

    if (res.ok && result.code === 1000) {
      Swal.fire({
        icon: 'success',
        title: 'Thành công',
        text: 'Xóa tour thành công',
        timer: 2000,
        showConfirmButton: false
      });
      // → Reload lại danh sách (SPA) hoặc reload toàn bộ trang
      loadTourList(); // nếu bạn muốn refresh chỉ table
      // window.location.reload(); // nếu bạn muốn reload hẳn trang
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Thất bại',
        text: result.message || "Xóa tour thất bại"
      });
    }
  } catch (err) {
    console.error(err);
    Swal.fire({
      icon: 'error',
      title: 'Lỗi',
      text: 'Không thể kết nối máy chủ'
    });
  }
}

function renderPagination() {
  const totalPages = Math.ceil(toursData.length / pageSize);
  if (totalPages <= 1) return;

  const pagination = document.createElement("nav");
  pagination.className = "mt-4";
  pagination.innerHTML = `
    <ul class="pagination justify-content-center">
      <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
        <a class="page-link" href="javascript:void(0)" onclick="changePage(${currentPage - 1
    })">Trang trước</a>
      </li>
      ${Array.from(
      { length: totalPages },
      (_, i) => `
        <li class="page-item ${currentPage === i + 1 ? "active" : ""}">
          <a class="page-link" href="javascript:void(0)" onclick="changePage(${i + 1
        })">${i + 1}</a>
        </li>`
    ).join("")}
      <li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
        <a class="page-link" href="javascript:void(0)" onclick="changePage(${currentPage + 1
    })">Trang sau</a>
      </li>
    </ul>
  `;

  // Thêm vào đúng vị trí trong tourListBody
  const body = document.getElementById("tourListBody");
  if (body) body.appendChild(pagination);
}

function changePage(newPage) {
  const totalPages = Math.ceil(toursData.length / pageSize);
  if (newPage >= 1 && newPage <= totalPages) {
    currentPage = newPage;
    renderTourList();
  }
}

// ==== PROMOTION FUNCTIONS ====
async function loadPromotionList() {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    alert("Bạn chưa đăng nhập.");
    return;
  }

  try {
    const res = await fetch("/tourify/api/promotions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await res.json();
    if (res.ok && result.code === 1000) {
      promotionsData = result.result || []; // ✅ lưu dữ liệu vào biến toàn cục
      currentPromotionPage = 1;
      renderPromotionList(); // ✅ gọi hàm mới (không truyền biến)
    } else {
      document.getElementById("promotionListBody").innerHTML =
        "<div class='alert alert-warning'>Không có promotion nào được tìm thấy.</div>";
    }
  } catch (error) {
    console.error("❌ Lỗi khi lấy danh sách promotion:", error);
    document.getElementById("promotionListBody").innerHTML =
      "<div class='alert alert-danger'>Không thể kết nối máy chủ.</div>";
  }
}

function promotionStatusBadge(status) {
  switch ((status || "").toUpperCase()) {
    case "ACTIVE":
      return `<span class="badge bg-success-subtle text-success">Active</span>`;
    case "INACTIVE":
      return `<span class="badge bg-secondary-subtle text-secondary">Inactive</span>`;
    case "EXPIRED":
      return `<span class="badge bg-danger-subtle text-danger">Expired</span>`;
    default:
      return `<span class="badge bg-light text-dark">${status}</span>`;
  }
}

function sortPromotionBy(field) {
  // toggle nếu click lại cùng field
  if (promotionSortField === field) {
    promotionSortDir = promotionSortDir === "asc" ? "desc" : "asc";
  } else {
    promotionSortField = field;
    promotionSortDir = "asc";
  }
  // sắp xếp promotionsData
  promotionsData.sort((a, b) => {
    let va = a[field],
      vb = b[field];
    if (
      field === "discountPercent" ||
      field === "quantity" ||
      field === "minPurchase"
    ) {
      va = Number(a[field]) || 0;
      vb = Number(b[field]) || 0;
    } else {
      va = (va || "").toString().toLowerCase();
      vb = (vb || "").toString().toLowerCase();
    }
    if (va < vb) return promotionSortDir === "asc" ? -1 : 1;
    if (va > vb) return promotionSortDir === "asc" ? 1 : -1;
    return 0;
  });
  currentPromotionPage = 1;
  renderPromotionList();
}

function renderPromotionList() {
  const body = document.getElementById("promotionListBody");
  if (!body) return;

  body.innerHTML = "";

  // Build table
  const table = document.createElement("table");
  table.className = "table table-hover table-modern mb-0 w-100 align-middle";
  table.innerHTML = `
    <thead class="table-success text-nowrap">
      <tr>
            <th style="width:36px"><input type="checkbox" id="chkAllPromotions"></th>

            <th style="width:120px; cursor:pointer"
                onclick="sortPromotionBy('code')">
              Code <i id="icon-code" class="bi"></i>
            </th>

            <th style="width:200px; cursor:pointer"
                onclick="sortPromotionBy('description')">
              Description <i id="icon-description" class="bi"></i>
            </th>

            <th style="width:80px; cursor:pointer"
                onclick="sortPromotionBy('discountPercent')">
              Discount <i id="icon-discountPercent" class="bi"></i>
            </th>

            <th style="width:80px; cursor:pointer"
                onclick="sortPromotionBy('quantity')">
              Quantity <i id="icon-quantity" class="bi"></i>
            </th>

            <th style="width:100px; cursor:pointer"
                onclick="sortPromotionBy('minPurchase')">
              Min Purchase <i id="icon-minPurchase" class="bi"></i>
            </th>

            <th style="width:100px; cursor:pointer"
                onclick="sortPromotionBy('startTime')">
              Start Time <i id="icon-startTime" class="bi"></i>
            </th>

            <th style="width:100px; cursor:pointer"
                onclick="sortPromotionBy('endTime')">
              End Time <i id="icon-endTime" class="bi"></i>
            </th>

            <th style="width:80px">Status</th>
            <th style="width:100px">Created By</th>
            <th class="text-center" style="width:80px">Action</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  body.appendChild(table);

  const tbody = table.querySelector("tbody");
  if (!Array.isArray(promotionsData) || promotionsData.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="11" class="text-center py-4">
          <div class="alert alert-warning mb-0">Chưa có promotion nào.</div>
        </td>
      </tr>
    `;
    renderPromotionPagination();
    return;
  }

  // Paging
  const start = (currentPromotionPage - 1) * pageSize;
  const end = start + pageSize;
  const list = promotionsData.slice(start, end);

  // Use DocumentFragment for performance
  const frag = document.createDocumentFragment();

  for (const promotion of list) {
    const discount = (Number(promotion.discountPercent) || 0) + "%";
    const quantity = promotion.quantity || 0;
    const minPurchase =
      (Number(promotion.minPurchase) || 0).toLocaleString("vi-VN") + " ₫";
    const startTime = promotion.startTime
      ? new Date(promotion.startTime).toLocaleDateString("vi-VN")
      : "-";
    const endTime = promotion.endTime
      ? new Date(promotion.endTime).toLocaleDateString("vi-VN")
      : "-";
    // Xử lý hiển thị người tạo promotion - ưu tiên userName
    let creatorDisplay = "-";
    if (promotion.createdByUserName) {
      // Ưu tiên sử dụng userName từ backend
      creatorDisplay = promotion.createdByUserName;
    } else if (promotion.createdBy) {
      // Fallback: xử lý createdBy nếu không có userName
      if (typeof promotion.createdBy === 'object' && promotion.createdBy.firstName) {
        creatorDisplay = `${promotion.createdBy.firstName} ${promotion.createdBy.lastName || ''}`.trim();
      } else if (typeof promotion.createdBy === 'string') {
        if (promotion.createdBy.includes('@')) {
          const username = promotion.createdBy.split('@')[0];
          creatorDisplay = username.charAt(0).toUpperCase() + username.slice(1);
        } else {
          creatorDisplay = promotion.createdBy.charAt(0).toUpperCase() + promotion.createdBy.slice(1);
        }
      }
    }
    const creator = creatorDisplay;

    // Cắt ngắn description nếu quá dài
    const description = promotion.description || "-";
    const shortDescription =
      description.length > 50
        ? description.substring(0, 50) + "..."
        : description;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="checkbox" data-id="${promotion.promotionId}"></td>
      <td>
        <div class="fw-semibold" style="font-size:0.95rem;">${promotion.code || "-"
      }</div>
      </td>
      <td class="align-middle text-break" style="max-width: 200px;" title="${description}">${shortDescription}</td>
      <td class="align-middle text-success fw-semibold text-center">${discount}</td>
      <td class="align-middle text-center">${quantity}</td>
      <td class="align-middle text-center">${minPurchase}</td>
      <td class="align-middle text-center" style="font-size:0.9rem;">${startTime}</td>
      <td class="align-middle text-center" style="font-size:0.9rem;">${endTime}</td>
      <td class="align-middle text-center">${promotionStatusBadge(
        promotion.status
      )}</td>
      <td class="align-middle text-center">${creator}</td>
      <td class="align-middle text-center">
        <i
          class="bi bi-pencil text-warning me-2"
          title="Edit"
          onclick="editPromotion('${promotion.promotionId}')"
        ></i>
        <i
          class="bi bi-trash text-danger"
          title="Delete"
          onclick="deletePromotion('${promotion.promotionId}')"
        ></i>
      </td>
    `;
    frag.appendChild(tr);
  }

  tbody.appendChild(frag);
  // ⚙️ cập nhật icon mũi tên
  [
    "code",
    "description",
    "discountPercent",
    "quantity",
    "minPurchase",
    "startTime",
    "endTime",
  ].forEach((field) => {
    const icon = document.getElementById(`icon-${field}`);
    if (!icon) return;
    icon.className = "bi"; // reset classes
    if (promotionSortField === field) {
      icon.classList.add(
        promotionSortDir === "asc" ? "bi-caret-up-fill" : "bi-caret-down-fill"
      );
    } else {
      icon.classList.add("bi-caret-down");
    }
  });

  // === Select All Checkbox ===
  const chkAll = table.querySelector("#chkAllPromotions");
  if (chkAll) {
    chkAll.addEventListener("change", function () {
      const isChecked = this.checked;
      // đánh dấu hoặc bỏ đánh dấu tất cả các checkbox trong tbody
      table.querySelectorAll('tbody input[type="checkbox"]').forEach((cb) => {
        cb.checked = isChecked;
      });
    });
  }
  renderPromotionPagination();
}

function renderPromotionPagination() {
  const totalPages = Math.ceil(promotionsData.length / pageSize);
  if (totalPages <= 1) return;

  const pagination = document.createElement("nav");
  pagination.className = "mt-4";
  pagination.innerHTML = `
    <ul class="pagination justify-content-center">
      <li class="page-item ${currentPromotionPage === 1 ? "disabled" : ""}">
        <a class="page-link" href="javascript:void(0)" onclick="changePromotionPage(${currentPromotionPage - 1
    })">Trang trước</a>
      </li>
      ${Array.from(
      { length: totalPages },
      (_, i) => `
        <li class="page-item ${currentPromotionPage === i + 1 ? "active" : ""}">
          <a class="page-link" href="javascript:void(0)" onclick="changePromotionPage(${i + 1
        })">${i + 1}</a>
        </li>`
    ).join("")}
      <li class="page-item ${currentPromotionPage === totalPages ? "disabled" : ""
    }">
        <a class="page-link" href="javascript:void(0)" onclick="changePromotionPage(${currentPromotionPage + 1
    })">Trang sau</a>
      </li>
    </ul>
  `;

  // Thêm vào đúng vị trí trong promotionListBody
  const body = document.getElementById("promotionListBody");
  if (body) body.appendChild(pagination);
}

function changePromotionPage(newPage) {
  const totalPages = Math.ceil(promotionsData.length / pageSize);
  if (newPage >= 1 && newPage <= totalPages) {
    currentPromotionPage = newPage;
    renderPromotionList();
  }
}

async function deletePromotion(promotionId) {
  if (!confirm("Bạn có chắc chắn muốn xóa promotion này?")) return;

  const token = localStorage.getItem("accessToken");
  if (!token) {
    alert("Bạn chưa đăng nhập.");
    return;
  }

  try {
    const res = await fetch("/tourify/api/promotions", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        promotionIds: [promotionId],
      }),
    });

    const result = await res.json();
    if (res.ok && result.code === 1000) {
      showPopup("success", "Success", "Promotion đã được xóa thành công!");
      loadPromotionList(); // Reload danh sách
    } else {
      showPopup("error", "Error", result.message || "Không thể xóa promotion");
    }
  } catch (error) {
    console.error("❌ Lỗi khi xóa promotion:", error);
    showPopup("error", "Error", "Không thể kết nối máy chủ");
  }
}

// Hàm xóa nhiều promotion cùng lúc
async function deleteMultiplePromotions(promotionIds) {
  if (!promotionIds || promotionIds.length === 0) {
    showPopup("warning", "Chú ý", "Vui lòng chọn ít nhất 1 promotion để xóa.");
    return;
  }

  if (!confirm(`Bạn có chắc muốn xóa ${promotionIds.length} promotion đã chọn?`)) {
    return;
  }

  const token = localStorage.getItem("accessToken");
  if (!token) {
    alert("Bạn chưa đăng nhập.");
    return;
  }

  try {
    const res = await fetch("/tourify/api/promotions", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        promotionIds: promotionIds,
      }),
    });

    const result = await res.json();
    if (res.ok && result.code === 1000) {
      showPopup(
        "success",
        "Success",
        `Xóa thành công ${promotionIds.length} promotion.`
      );
      loadPromotionList(); // Reload danh sách
    } else {
      showPopup(
        "error",
        "Error",
        result.message || "Không thể xóa promotions"
      );
    }
  } catch (error) {
    console.error("❌ Lỗi khi xóa promotions:", error);
    showPopup("error", "Error", "Không thể kết nối máy chủ");
  }
}

// Biến toàn cục để lưu promotion đang edit

async function editPromotion(promotionId) {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    alert("Bạn chưa đăng nhập.");
    return;
  }

  try {
    // Tìm promotion trong danh sách hiện tại
    const promotion = promotionsData.find(p => p.promotionId === promotionId);
    if (!promotion) {
      showPopup("error", "Error", "Không tìm thấy promotion");
      return;
    }

    currentEditingPromotion = promotion;
    showEditPromotionModal();
  } catch (error) {
    console.error("❌ Lỗi khi tải thông tin promotion:", error);
    showPopup("error", "Error", "Không thể tải thông tin promotion");
  }
}

function showEditPromotionModal() {
  if (!currentEditingPromotion) return;

  const modal = document.createElement('div');
  modal.className = 'modal fade';
  modal.id = 'editPromotionModal';
  modal.setAttribute('tabindex', '-1');
  modal.setAttribute('aria-labelledby', 'editPromotionModalLabel');
  modal.setAttribute('aria-hidden', 'true');

  // Format datetime cho input
  const formatDateTimeForInput = (dateTimeStr) => {
    if (!dateTimeStr) return '';
    const date = new Date(dateTimeStr);
    return date.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:MM
  };

  modal.innerHTML = `
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="editPromotionModalLabel">
            <i class="bi bi-pencil-square text-warning me-2"></i>
            Chỉnh sửa Promotion: ${currentEditingPromotion.code}
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form id="editPromotionForm">
            <div class="row g-3">
              <!-- Code -->
              <div class="col-md-6">
                <label for="editCode" class="form-label fw-semibold">
                  <i class="bi bi-tag me-1"></i>Mã khuyến mãi <span class="text-danger">*</span>
                </label>
                <input type="text" class="form-control" id="editCode" 
                       value="${currentEditingPromotion.code || ''}" required>
              </div>

              <!-- Quantity -->
              <div class="col-md-6">
                <label for="editQuantity" class="form-label fw-semibold">
                  <i class="bi bi-box me-1"></i>Số lượng <span class="text-danger">*</span>
                </label>
                <input type="number" class="form-control" id="editQuantity" 
                       value="${currentEditingPromotion.quantity || 0}" min="0" required>
              </div>

              <!-- Discount Percent -->
              <div class="col-md-6">
                <label for="editDiscountPercent" class="form-label fw-semibold">
                  <i class="bi bi-percent me-1"></i>Phần trăm giảm giá <span class="text-danger">*</span>
                </label>
                <div class="input-group">
                  <input type="number" class="form-control" id="editDiscountPercent" 
                         value="${currentEditingPromotion.discountPercent || 0}" min="0" max="100" required>
                  <span class="input-group-text">%</span>
                </div>
              </div>

              <!-- Min Purchase -->
              <div class="col-md-6">
                <label for="editMinPurchase" class="form-label fw-semibold">
                  <i class="bi bi-currency-dollar me-1"></i>Giá trị tối thiểu <span class="text-danger">*</span>
                </label>
                <div class="input-group">
                  <input type="number" class="form-control" id="editMinPurchase" 
                         value="${currentEditingPromotion.minPurchase || 0}" min="0" required>
                  <span class="input-group-text">₫</span>
                </div>
              </div>

              <!-- Start Time -->
              <div class="col-md-6">
                <label for="editStartTime" class="form-label fw-semibold">
                  <i class="bi bi-calendar-event me-1"></i>Thời gian bắt đầu <span class="text-danger">*</span>
                </label>
                <input type="datetime-local" class="form-control" id="editStartTime" 
                       value="${formatDateTimeForInput(currentEditingPromotion.startTime)}" required>
              </div>

              <!-- End Time -->
              <div class="col-md-6">
                <label for="editEndTime" class="form-label fw-semibold">
                  <i class="bi bi-calendar-x me-1"></i>Thời gian kết thúc <span class="text-danger">*</span>
                </label>
                <input type="datetime-local" class="form-control" id="editEndTime" 
                       value="${formatDateTimeForInput(currentEditingPromotion.endTime)}" required>
              </div>

              <!-- Description -->
              <div class="col-12">
                <label for="editDescription" class="form-label fw-semibold">
                  <i class="bi bi-text-paragraph me-1"></i>Mô tả
                </label>
                <textarea class="form-control" id="editDescription" rows="3" 
                          placeholder="Nhập mô tả chi tiết về khuyến mãi...">${currentEditingPromotion.description || ''}</textarea>
              </div>

              <!-- Conditions -->
              <div class="col-12">
                <label for="editConditions" class="form-label fw-semibold">
                  <i class="bi bi-list-check me-1"></i>Điều kiện áp dụng
                </label>
                <textarea class="form-control" id="editConditions" rows="3" 
                          placeholder="Nhập các điều kiện áp dụng khuyến mãi...">${currentEditingPromotion.conditions || ''}</textarea>
              </div>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-info" onclick="resetEditPromotionForm()">
            <i class="bi bi-arrow-counterclockwise me-1"></i>Reset
          </button>
          <button type="button" class="btn btn-danger" onclick="clearEditPromotionForm()">
            <i class="bi bi-arrow-clockwise me-1"></i>Clear All
          </button>
          <button type="button" class="btn" onclick="saveEditPromotion()" style="background-color: #2f8765; color: white; border-color: #2f8765;">
            <i class="bi bi-check-circle me-1"></i>Save Changes
          </button>
        </div>
      </div>
    </div>
  `;

  // Thêm modal vào body
  document.body.appendChild(modal);

  // Hiển thị modal
  const bootstrapModal = new bootstrap.Modal(modal);
  bootstrapModal.show();

  // Xử lý khi modal đóng
  modal.addEventListener('hidden.bs.modal', function () {
    document.body.removeChild(modal);
    currentEditingPromotion = null;
  });
}

function resetEditPromotionForm() {
  if (!confirm("Bạn có chắc chắn muốn reset lại thông tin cũ của promotion?")) {
    return;
  }

  // Reset form về giá trị ban đầu của promotion
  if (currentEditingPromotion) {
    const formatDateTimeForInput = (dateTimeStr) => {
      if (!dateTimeStr) return '';
      const date = new Date(dateTimeStr);
      return date.toISOString().slice(0, 16);
    };

    document.getElementById('editCode').value = currentEditingPromotion.code || '';
    document.getElementById('editQuantity').value = currentEditingPromotion.quantity || 0;
    document.getElementById('editDiscountPercent').value = currentEditingPromotion.discountPercent || 0;
    document.getElementById('editMinPurchase').value = currentEditingPromotion.minPurchase || 0;
    document.getElementById('editStartTime').value = formatDateTimeForInput(currentEditingPromotion.startTime);
    document.getElementById('editEndTime').value = formatDateTimeForInput(currentEditingPromotion.endTime);
    document.getElementById('editDescription').value = currentEditingPromotion.description || '';
    document.getElementById('editConditions').value = currentEditingPromotion.conditions || '';
  }

  showPopup("info", "Thông báo", "Đã reset lại thông tin cũ của promotion!");
}

function clearEditPromotionForm() {
  if (!confirm("Bạn có chắc chắn muốn xóa tất cả thông tin trong form?")) {
    return;
  }

  // Xóa trắng tất cả các trường trong form
  document.getElementById('editCode').value = '';
  document.getElementById('editQuantity').value = '';
  document.getElementById('editDiscountPercent').value = '';
  document.getElementById('editMinPurchase').value = '';
  document.getElementById('editStartTime').value = '';
  document.getElementById('editEndTime').value = '';
  document.getElementById('editDescription').value = '';
  document.getElementById('editConditions').value = '';

  showPopup("info", "Thông báo", "Đã xóa tất cả thông tin trong form!");
}

async function saveEditPromotion() {
  if (!currentEditingPromotion) {
    showPopup("error", "Error", "Không có promotion nào đang được chỉnh sửa");
    return;
  }

  // Validate form
  const form = document.getElementById('editPromotionForm');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // Thu thập dữ liệu từ form
  const formData = {
    code: document.getElementById('editCode').value.trim(),
    quantity: parseInt(document.getElementById('editQuantity').value) || 0,
    discountPercent: parseInt(document.getElementById('editDiscountPercent').value) || 0,
    minPurchase: parseInt(document.getElementById('editMinPurchase').value) || 0,
    startTime: document.getElementById('editStartTime').value,
    endTime: document.getElementById('editEndTime').value,
    description: document.getElementById('editDescription').value.trim(),
    conditions: document.getElementById('editConditions').value.trim(),
    tourIds: [] // Giữ nguyên danh sách tour hiện tại
  };

  // Validate logic
  if (formData.discountPercent < 0 || formData.discountPercent > 100) {
    showPopup("error", "Lỗi", "Phần trăm giảm giá phải từ 0-100%");
    return;
  }

  if (new Date(formData.startTime) >= new Date(formData.endTime)) {
    showPopup("error", "Lỗi", "Thời gian kết thúc phải sau thời gian bắt đầu");
    return;
  }

  if (!confirm("Bạn có chắc chắn muốn lưu các thay đổi?")) {
    return;
  }

  const token = localStorage.getItem("accessToken");
  if (!token) {
    alert("Bạn chưa đăng nhập.");
    return;
  }

  try {
    const res = await fetch(`/tourify/api/promotions/${currentEditingPromotion.promotionId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const result = await res.json();
    if (res.ok && result.code === 1000) {
      showPopup("success", "Thành công", "Promotion đã được cập nhật thành công!");

      // Đóng modal
      const modal = document.getElementById('editPromotionModal');
      if (modal) {
        const bootstrapModal = bootstrap.Modal.getInstance(modal);
        bootstrapModal.hide();
      }

      // Reload danh sách promotion
      loadPromotionList();
    } else {
      showPopup("error", "Lỗi", result.message || "Không thể cập nhật promotion");
    }
  } catch (error) {
    console.error("❌ Lỗi khi cập nhật promotion:", error);
    showPopup("error", "Lỗi", "Không thể kết nối máy chủ");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const token = localStorage.getItem("accessToken");
  const loginBtn = document.getElementById("login-link");
  const logoutBtn = document.getElementById("logout-link");

  if (token) {
    // Đã đăng nhập: Hiện Logout, ẩn Login
    if (logoutBtn) logoutBtn.style.display = "";
    if (loginBtn) loginBtn.style.display = "none";
  } else {
    // Chưa đăng nhập: Hiện Login, ẩn Logout
    if (logoutBtn) logoutBtn.style.display = "none";
    if (loginBtn) loginBtn.style.display = "";
  }

  // Gắn event login nếu muốn
  if (loginBtn) {
    loginBtn.onclick = function () {
      window.location.href = "/tourify/login"; // Đổi thành đường dẫn login của bạn
    };
  }

  // Khởi tạo username và avatar ngay khi trang load
  updateNavbarAvatar("/static/images/avatar_default.jpg");
});

document.getElementById("logout-link")?.addEventListener("click", function () {
  localStorage.removeItem("accessToken");
  window.location.href = "/tourify/login"; // hoặc reload lại trang
});

// ==== TOAST POPUP - Hiển thị thông báo góc phải ====
function showPopup(type, title, message) {
  // Legacy function - now using Swal.fire instead
  Swal.fire({
    icon: type === 'success' ? 'success' :
      type === 'error' || type === 'danger' ? 'error' :
        type === 'warning' ? 'warning' : 'info',
    title: title,
    text: message,
    timer: type === 'success' ? 2000 : undefined,
    showConfirmButton: type !== 'success'
  });
}

// Utility function for consistent Swal popups
function showSwalPopup(options) {
  const defaultOptions = {
    timer: 2000,
    showConfirmButton: false,
    toast: false,
    position: 'center'
  };

  return Swal.fire({
    ...defaultOptions,
    ...options
  });
}

// Confirmation dialog utility
async function showConfirmDialog(options) {
  const defaultOptions = {
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Có, tiếp tục!',
    cancelButtonText: 'Hủy'
  };

  return Swal.fire({
    ...defaultOptions,
    ...options
  });
}

// ==== JWT decode helpers ====
function getRoleFromToken(token) {
  if (!token) return null;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const payload = JSON.parse(jsonPayload);
    return (payload.role || "").toLowerCase();
  } catch {
    return null;
  }
}
function getSubCompanyIdFromToken(token) {
  if (!token) return null;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const payload = JSON.parse(jsonPayload);
    return payload.subCompanyId || payload.userId || null;
  } catch {
    return null;
  }
}

// ==== Format tiền tệ, ngày tháng ====
function formatVND(amount) {
  return (Number(amount) || 0).toLocaleString("vi-VN") + " ₫";
}
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
function formatAccountDate(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ================== ANALYTICS PAGE MAIN FUNCTION ===================
function initAnalyticsPage() {
  const btnFilter = document.getElementById("btnFilter");
  const inpStart = document.getElementById("startDate");
  const inpEnd = document.getElementById("endDate");
  if (!btnFilter || !inpStart || !inpEnd) return;

  const accessToken = localStorage.getItem("accessToken");
  const role = getRoleFromToken(accessToken)?.toLowerCase();
  let chartObj = null;

  function toISOStringDateOnly(dateStr, isEnd = false) {
    if (!dateStr) return "";
    return dateStr + (isEnd ? "T23:59:59" : "T00:00:00");
  }

  async function loadActiveToursCount() {
    try {
      let url = "/tourify/api/revenue/active-tours/count";
      if (role === "sub_company") {
        const subId = getSubCompanyIdFromToken(accessToken);
        if (subId) url += `?subCompanyId=${subId}`;
      }
      const resp = await fetch(url, { headers: { Authorization: "Bearer " + accessToken } });
      if (resp.ok) {
        const j = await resp.json();
        document.getElementById("activeToursCount").innerHTML = `<span class="kpi-value">${j.result || j.count || 0}</span>`;
      }
    } catch(e) { console.error(e); }
  }

  async function loadTopBookedTours() {
    try {
      let url = `/tourify/api/revenue/top-booked?limit=10`;
      if (role === "sub_company") {
        const subId = getSubCompanyIdFromToken(accessToken);
        if (subId) url += `&subCompanyId=${subId}`;
      }
      const resp = await fetch(url, { headers: { Authorization: "Bearer " + accessToken } });
      const tbody = document.getElementById("topBookedToursTbody");
      if (!tbody) return;
      if (resp.ok) {
        const json = await resp.json();
        const data = Array.isArray(json.result) ? json.result : [];
        tbody.innerHTML = data.length 
          ? data.map(t => `<tr><td>${t.tourName}</td><td class="text-end">${t.bookingCount}</td></tr>`).join("") 
          : '<tr><td colspan="2" class="text-center text-muted">No data</td></tr>';
      }
    } catch(e) { console.error(e); }
  }

  async function fetchAIInsights(start, end) {
    try {
      const startIso = toISOStringDateOnly(start, false);
      const endIso = toISOStringDateOnly(end, true);
      let url = `/tourify/api/ai/ai-insights?start=${encodeURIComponent(startIso)}&end=${encodeURIComponent(endIso)}`;
      if (role === "sub_company") {
        const subId = getSubCompanyIdFromToken(accessToken);
        if (subId) url += `&subCompanyId=${encodeURIComponent(subId)}`;
      }
      const resp = await fetch(url, { headers: { Authorization: "Bearer " + accessToken } });
      if (resp.ok) {
        const data = await resp.json();
        document.getElementById("aiTrends").innerHTML = data.trends
          ? `<div class="alert alert-info">${data.trends}</div>`
          : `<div class="text-muted">No trend insights found.</div>`;
        const topToursDiv = document.getElementById("aiTopTours");
        if (Array.isArray(data.hotTours) && data.hotTours.length > 0) {
          topToursDiv.innerHTML = `<div class="row">` + data.hotTours.map(tour => `
            <div class="col-md-6 col-lg-4 mb-3">
              <div class="card shadow-sm h-100">
                <div class="card-body">
                  <h6 class="fw-bold mb-2">${tour.tourName}</h6>
                  <div class="mb-1">
                    <span class="badge bg-warning text-dark me-1">AI Hot${tour.bookingCount ? ` (${tour.bookingCount})` : ""}</span>
                  </div>
                  <small class="text-muted">${tour.reason || ""}</small>
                </div>
              </div>
            </div>`).join("") + `</div>`;
        } else {
          topToursDiv.innerHTML = `<div class="text-muted">No hot tours detected by AI.</div>`;
        }
      }
    } catch (err) {
      console.error(err);
      if(document.getElementById("aiTrends")) document.getElementById("aiTrends").innerHTML = `<div class="text-danger">Cannot load AI insights.</div>`;
    }
  }

  async function loadRevenueAndCharts(start, end, timeUnit) {
    try {
      const headers = { Authorization: "Bearer " + accessToken };
      let sysData = [];
      let data = [];
      
      let urlCmp = `/tourify/api/revenue/company/by-${timeUnit}?start=${start}&end=${end}`;
      if (role === "sub_company") {
        const subId = getSubCompanyIdFromToken(accessToken);
        urlCmp = `/tourify/api/revenue/by-${timeUnit}?subCompanyId=${subId}&start=${start}&end=${end}`;
        const resp = await fetch(urlCmp, { headers });
        if(resp.ok) data = await resp.json();
        sysData = data;
      } else {
        const urlSys = `/tourify/api/revenue/system/by-${timeUnit}?start=${start}&end=${end}`;
        const [rSys, rCmp] = await Promise.all([
          fetch(urlSys, { headers }),
          fetch(urlCmp, { headers })
        ]);
        if(rSys.ok) sysData = await rSys.json();
        if(rCmp.ok) data = await rCmp.json();
      }

      // KPIs Calculate from data
      let totalRev = 0;
      data.forEach(r => totalRev += Number(r.totalRevenue) || 0);
      document.getElementById("totalRevenueCount").innerHTML = `<span class="kpi-value">${formatVND(totalRev)}</span>`;
      
      let companies = new Set();
      data.forEach(r => { if(r.companyName) companies.add(r.companyName); });
      document.getElementById("companiesCount").innerHTML = `<span class="kpi-value">${role === 'admin' ? companies.size : 1}</span>`;
      
      // Calculate bookings mock (or use actual if backend provides it)
      // For now we just use a placeholder based on active tours count or top booked tours sum
      let totalBk = document.querySelectorAll("#topBookedToursTbody .text-end");
      let bkCount = 0;
      totalBk.forEach(e => bkCount += parseInt(e.innerText) || 0);
      if(bkCount === 0) bkCount = data.length * 3; // Mock logic if 0
      document.getElementById("totalBookingsCount").innerHTML = `<span class="kpi-value">${bkCount}</span>`;
      
      let avg = bkCount > 0 ? totalRev / bkCount : 0;
      document.getElementById("avgRevenueCount").innerHTML = `<span class="kpi-value">${formatVND(avg)}</span>`;
      document.getElementById("newBookingsCount").innerHTML = `<span class="kpi-value">${Math.floor(bkCount * 0.3)}</span>`;

      // Render Table
      const tbody = document.getElementById("systemTbodyDay");
      if (tbody) {
        if (!data || data.length === 0) {
          tbody.innerHTML = `<tr><td colspan="3" class="text-center text-muted">No data</td></tr>`;
        } else {
          tbody.innerHTML = data.map(row => {
            let label = row.time || row.date || row.month || row.year || "-";
            let company = row.companyName || (role === "admin" ? "-" : "Your Company");
            let val = Number(row.totalRevenue) || 0;
            return `<tr><td>${label}</td><td>${company}</td><td>${formatVND(val)}</td></tr>`;
          }).join("");
        }
      }

      // Render Chart
      const ctx = document.getElementById("systemDayChart");
      if (ctx) {
        if (chartObj) chartObj.destroy();
        let labels = [];
        let datasets = [];
        
        if (role === "admin") {
          sysData.forEach(r => labels.push(r.time || r.date || r.month || r.year || "-"));
          datasets = [{
            label: "System Revenue",
            data: sysData.map(r => Number(r.totalRevenue) || 0),
            backgroundColor: "#2b6b50"
          }];
        } else {
          data.forEach(r => labels.push(r.time || r.date || r.month || r.year || "-"));
          datasets = [{
            label: "Company Revenue",
            data: data.map(r => Number(r.totalRevenue) || 0),
            backgroundColor: "#2b6b50"
          }];
        }

        chartObj = new Chart(ctx.getContext("2d"), {
          type: "bar",
          data: { labels, datasets },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true } },
            scales: { y: { beginAtZero: true } }
          }
        });
      }
    } catch (e) {
      console.error(e);
      document.getElementById("systemTbodyDay").innerHTML = `<tr><td colspan="3" class="text-danger text-center">Data error</td></tr>`;
    }
  }

  function fetchAll() {
    const s = inpStart.value;
    const e = inpEnd.value;
    if (!s || !e) return;
    
    // First load basic stats
    loadActiveToursCount();
    loadTopBookedTours().then(() => {
      // Get selected time unit
      let unit = "day";
      const activeBtn = document.querySelector(".btn-group .btn.active");
      if (activeBtn) unit = activeBtn.textContent.trim().toLowerCase();
      
      // Load Revenue & Charts which also calculate other KPIs
      loadRevenueAndCharts(s, e, unit);
    });
    fetchAIInsights(s, e);
  }

  btnFilter.onclick = fetchAll;

  // Time unit buttons
  document.querySelectorAll(".btn-group .btn").forEach(btn => {
    btn.onclick = function() {
      document.querySelectorAll(".btn-group .btn").forEach(b => {
        b.classList.remove("active", "btn-success", "text-white");
        b.classList.add("btn-outline-secondary");
      });
      this.classList.remove("btn-outline-secondary");
      this.classList.add("btn-success", "text-white", "active");
      fetchAll();
    }
  });

  const today = new Date();
  inpEnd.value = today.toISOString().slice(0, 10);
  const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
  inpStart.value = lastMonth.toISOString().slice(0, 10);

  fetchAll();
}


// Utility functions are already defined above

// Gọi khi HTML đã load xong
document.addEventListener("DOMContentLoaded", initAnalyticsPage);

// ===================== ACCOUNT LIST (CUSTOMERS) =====================
function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch (e) {
    return {};
  }
}

function isAdmin(role) {
  return role && role.toUpperCase() === "ADMIN";
}

function isActive(status) {
  return status && status.toUpperCase() === "ACTIVE";
}

async function loadAccounts(query = "") {
  const userTable = document.getElementById("userTable");
  const companyTable = document.getElementById("companyTable");
  if (!userTable || !companyTable) return;
  const userTbody = userTable.querySelector("tbody");
  const companyTbody = companyTable.querySelector("tbody");
  if (!userTbody || !companyTbody) return;
  const token = localStorage.getItem("accessToken");
  if (!token) return;

  // Giải mã lấy role của người đăng nhập (không phân biệt hoa thường)
  const userInfo = parseJwt(token);
  const myRole = userInfo && userInfo.role ? userInfo.role.toUpperCase() : "";

  try {
    const resp = await fetch(
      "/tourify/api/user" +
      (query ? `?search=${encodeURIComponent(query)}` : ""),
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
      }
    );
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    const users = json.result || [];
    userTbody.innerHTML = "";
    companyTbody.innerHTML = "";
    users.forEach((u) => {
      let dob = u.dob ? formatAccountDate(u.dob) : "";
      const gender =
        u.gender === true || u.gender === "Male"
          ? "Male"
          : u.gender === false || u.gender === "Female"
            ? "Female"
            : "";
      const statusClass = isActive(u.status)
        ? "status-active"
        : "status-blocked";

      // Không phân biệt hoa thường khi kiểm tra role và status
      let lockBtn = "";
      const targetRole = u.role ? u.role.toUpperCase() : "";
      if (myRole === "ADMIN" && targetRole !== "ADMIN") {
        lockBtn = isActive(u.status)
          ? `<i class="fa fa-lock text-danger toggle-status-btn" title="Block Account" data-status="ACTIVE" data-userid="${u.userId}"></i>`
          : `<i class="fa fa-unlock text-success toggle-status-btn" title="Unblock Account" data-status="BLOCKED" data-userid="${u.userId}"></i>`;
      }

      const tr = document.createElement("tr");

      if (targetRole === "SUB_COMPANY") {
          const driveLink = u.socialLink ? `<a href="${u.socialLink}" target="_blank" class="text-primary text-decoration-underline">View Link</a>` : 'N/A';
          tr.innerHTML = `
            <td><input type="checkbox"></td>
            <td>${u.role || ""}</td>
            <td>
              <div class="d-flex align-items-center">
                <img src="${u.avatar || "/static/images/avatar_default.jpg"}"
                     style="width:36px;height:36px;border-radius:50%;object-fit:cover;margin-right:10px;border:2px solid #b7e4c7;">
                <div>
                  <div style="font-weight:600; color:#22292f;">${u.userName || ""}</div>
                </div>
              </div>
            </td>
            <td>${(u.firstName || "") + " " + (u.lastName || "")}</td>
            <td>${u.email || ""}</td>
            <td>${u.phoneNumber || ""}</td>
            <td>${u.address || ""}</td>
            <td>${driveLink}</td>
            <td><span class="${statusClass}">${u.status || ""}</span></td>
            <td class="action-btns">
              <i class="fa fa-pen text-primary" title="Edit"></i>
              ${lockBtn}
            </td>
          `;
          companyTbody.appendChild(tr);
      } else {
          tr.innerHTML = `
            <td><input type="checkbox"></td>
            <td>${u.role || ""}</td>
            <td>
              <div class="d-flex align-items-center">
                <img src="${u.avatar || "/static/images/avatar_default.jpg"}"
                     style="width:36px;height:36px;border-radius:50%;object-fit:cover;margin-right:10px;border:2px solid #b7e4c7;">
                <div>
                  <div style="font-weight:600; color:#22292f;">${u.userName || ""}</div>
                  <div style="font-size:0.95em; color:#8b909a;">${u.email || ""}</div>
                </div>
              </div>
            </td>
            <td>${(u.firstName || "") + " " + (u.lastName || "")}</td>
            <td>${gender}</td>
            <td>${u.phoneNumber || ""}</td>
            <td>${u.address || ""}</td>
            <td>${dob}</td>
            <td><span class="${statusClass}">${u.status || ""}</span></td>
            <td class="action-btns">
              <i class="fa fa-pen text-primary" title="Edit"></i>
              ${lockBtn}
            </td>
          `;
          userTbody.appendChild(tr);
      }

      // Gắn sự kiện cho từng nút lock/unlock của từng user (nếu có)
      const toggleBtn = tr.querySelector(".toggle-status-btn");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", async function () {
          const userId = this.getAttribute("data-userid");
          const status = this.getAttribute("data-status");
          if (!userId || !token) return;
          let url = "";
          let successMsg = "";
          let confirmMsg = "";
          let confirmBtnText = "";
          let confirmBtnColor = "";
          if (status && status.toUpperCase() === "ACTIVE") {
            url = `/tourify/api/useradmins/${userId}/lock`;
            successMsg = "Khoá tài khoản thành công!";
            confirmMsg = "Bạn có chắc chắn muốn khoá tài khoản này không?";
            confirmBtnText = "Vâng, Khóa!";
            confirmBtnColor = "#dc3545"; // danger red
          } else {
            url = `/tourify/api/useradmins/${userId}/unlock`;
            successMsg = "Mở khoá tài khoản thành công!";
            confirmMsg = "Bạn có chắc chắn muốn mở khoá tài khoản này không?";
            confirmBtnText = "Vâng, Mở khóa!";
            confirmBtnColor = "#198754"; // success green
          }

          Swal.fire({
            title: "Xác nhận",
            text: confirmMsg,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: confirmBtnColor,
            cancelButtonColor: "#6c757d",
            confirmButtonText: confirmBtnText,
            cancelButtonText: "Hủy"
          }).then(async (result) => {
            if (result.isConfirmed) {
              try {
                const resp = await fetch(url, {
                  method: "PUT",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + token,
                  },
                });
                if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
                showPopup("success", "Thành công", successMsg);
                loadAccounts(query); // Reload lại list để update icon
              } catch (e) {
                showPopup("error", "Lỗi", "Có lỗi xảy ra khi đổi trạng thái tài khoản.");
                console.error(e);
              }
            }
          });
        });
      }
    });
  } catch (err) {
    console.error("Fetch users failed:", err);
  }
}

function initCustomersPage() {
  const userTable = document.getElementById("userTable");
  const companyTable = document.getElementById("companyTable");
  if (!userTable || !companyTable) return;
  const userTbody = userTable.querySelector("tbody");
  const companyTbody = companyTable.querySelector("tbody");
  const searchInput = document.querySelector(
    'input[placeholder="Search account..."]'
  );
  if (!userTbody || !companyTbody || !searchInput) return;
  // Load lần đầu
  loadAccounts();
  // Debounce search
  searchInput.addEventListener("input", function () {
    clearTimeout(this._timeout);
    this._timeout = setTimeout(() => loadAccounts(this.value.trim()), 300);
  });
  // Action buttons (edit/delete) - có thể mở rộng sau
  const handleAction = function (e) {
    const btn = e.target.closest("i");
    if (!btn) return;
    // TODO: Gắn logic edit/delete nếu cần
    // Xử lý toggle block/unblock
    if (btn.classList.contains("toggle-status-btn")) {
      let status = btn.getAttribute("data-status");
      if (status === "ACTIVE") {
        btn.setAttribute("data-status", "BLOCKED");
        btn.classList.remove("fa-unlock", "text-success");
        btn.classList.add("fa-lock", "text-danger");
        btn.title = "Unblock Account";
      } else {
        btn.setAttribute("data-status", "ACTIVE");
        btn.classList.remove("fa-lock", "text-danger");
        btn.classList.add("fa-unlock", "text-success");
        btn.title = "Block Account";
      }
    }
  };
  userTbody.addEventListener("click", handleAction);
  companyTbody.addEventListener("click", handleAction);
}

async function loadServicesAndActivities() {
  // Load Services
  try {
    const res = await fetch("/tourify/api/services");
    const arr = await res.json();
    const select = document.getElementById("servicesSelect");
    select.innerHTML = "";
    if (Array.isArray(arr)) {
      arr.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.serviceId;
        opt.textContent = s.serviceName;
        select.appendChild(opt);
      });
    }
    if (typeof $ !== "undefined" && select)
      $(select).select2({ width: "100%", placeholder: "Select..." });
  } catch (e) {
    console.error("❌ Service fetch error:", e);
  }

  // Load Activities
  try {
    const res = await fetch("/tourify/api/activities");
    const arr = await res.json();
    const select = document.getElementById("activitiesSelect");
    select.innerHTML = "";
    if (Array.isArray(arr)) {
      arr.forEach((a) => {
        const opt = document.createElement("option");
        opt.value = a.activityId;
        opt.textContent = a.activityName;
        select.appendChild(opt);
      });
    }
    if (typeof $ !== "undefined" && select)
      $(select).select2({ width: "100%", placeholder: "Select..." });
  } catch (e) {
    console.error("❌ Activity fetch error:", e);
  }
}

async function loadDraftToursForSeller() {
  const token = localStorage.getItem("accessToken");
  try {
    const res = await fetch("/tourify/api/tours/all-draft", {
      headers: token ? { Authorization: "Bearer " + token } : {},
    });
    if (!res.ok) throw new Error("API error");
    const tours = await res.json();

    const tbody = document.querySelector("#sellerTable tbody");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (!Array.isArray(tours) || tours.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted">No draft tour found.</td></tr>`;
      return;
    }
    tours.forEach((tour, idx) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><input type="checkbox" data-id="${tour.tourId}"></td>
        <td>
          <img src="${tour.thumbnail || "https://via.placeholder.com/60x40?text=IMG"
        }"
               alt="Thumb" style="width:60px;height:40px;object-fit:cover;border-radius:6px;border:1.5px solid #ddd;">
        </td>
        <td>
          <span class="fw-semibold">${tour.tourName || "-"}</span>
        </td>
        <td>
          <span>${tour.createdByUserName || "-"}</span>
        </td>
        <td class="text-success">${tour.price ? Number(tour.price).toLocaleString("vi-VN") + " ₫" : "-"
        }</td>
        <td>${tour.placeName || "-"}</td>
        <td>${tour.createdAt
          ? new Date(tour.createdAt).toLocaleDateString("vi-VN")
          : "-"
        }</td>
        <td>
          <button class="btn btn-outline-success btn-sm" title="Approve" onclick="approveTour('${tour.tourId
        }')">
            <i class="bi bi-check-lg"></i>
          </button>
          <button class="btn btn-outline-danger btn-sm" title="Reject" onclick="rejectTour('${tour.tourId}')">
            <i class="bi bi-x-circle"></i>
          </button>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (e) {
    const tbody = document.querySelector("#sellerTable tbody");
    if (tbody)
      tbody.innerHTML = `<tr><td colspan="8" class="text-danger text-center">Error loading draft tours</td></tr>`;
    console.error(e);
  }
}

async function approveTour(tourId) {
  const result = await showConfirmDialog({
    title: 'Xác nhận duyệt',
    text: 'Bạn chắc chắn muốn duyệt tour này?',
    icon: 'question',
    confirmButtonColor: '#28a745',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Có, duyệt nó!'
  });

  if (!result.isConfirmed) return;

  const token = localStorage.getItem("accessToken");
  try {
    const res = await fetch(`/tourify/api/tours/${tourId}/approve`, {
      method: "PUT",
      headers: { Authorization: "Bearer " + token },
    });
    if (!res.ok) throw new Error("Approve failed");
    // Thông báo
    Swal.fire({
      icon: 'success',
      title: 'Thành công',
      text: 'Tour đã được duyệt!',
      timer: 2000,
      showConfirmButton: false
    });
    // Reload lại bảng
    loadDraftToursForSeller();
  } catch (e) {
    Swal.fire({
      icon: 'error',
      title: 'Thất bại',
      text: 'Không thể duyệt tour!'
    });
    console.error(e);
  }
}

async function deleteTour(tourId) {
  const result = await showConfirmDialog({
    title: 'Xác nhận xóa',
    text: 'Bạn chắc chắn muốn xóa tour này?',
    confirmButtonText: 'Có, xóa nó!'
  });

  if (!result.isConfirmed) return;

  const token = localStorage.getItem("accessToken");
  try {
    const res = await fetch(`/tourify/api/tours/${tourId}`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    });
    const data = await res.json();
    if (res.ok && data.code === 1000) {
      Swal.fire({
        icon: 'success',
        title: 'Thành công',
        text: data.message || "Xóa tour thành công!",
        timer: 2000,
        showConfirmButton: false
      });
      loadDraftToursForSeller(); // Reload lại bảng, hoặc gọi hàm tương tự bạn đã dùng
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Thất bại',
        text: data.message || "Xóa tour thất bại!"
      });
    }
  } catch (e) {
    Swal.fire({
      icon: 'error',
      title: 'Lỗi',
      text: 'Không thể kết nối máy chủ!'
    });
    console.error(e);
  }
}

async function rejectTour(tourId) {
  const result = await showConfirmDialog({
    title: 'Xác nhận từ chối',
    text: 'Bạn chắc chắn muốn từ chối tour này?',
    confirmButtonText: 'Có, từ chối!'
  });

  if (!result.isConfirmed) return;

  const token = localStorage.getItem("accessToken");
  try {
    const res = await fetch(`/tourify/api/tours/${tourId}/reject`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ reason: "Không đạt yêu cầu" }) // Nếu muốn gửi lý do
    });

    const data = await res.json();
    if (res.ok && data.code === 1000) {
      Swal.fire({
        icon: 'success',
        title: 'Thành công',
        text: data.message || "Đã từ chối tour!",
        timer: 2000,
        showConfirmButton: false
      });
      loadDraftToursForSeller(); // reload lại danh sách
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Thất bại',
        text: data.message || "Từ chối tour thất bại!"
      });
    }
  } catch (e) {
    Swal.fire({
      icon: 'error',
      title: 'Lỗi',
      text: 'Không thể kết nối máy chủ!'
    });
    console.error(e);
  }
}


// ==== ADD PROMOTION LOGIC ====
const promotionRequiredFields = [
  { selector: "#promotionCode", label: "Code" },
  { selector: "#promotionDescription", label: "Description" },
  { selector: "#promotionQuantity", label: "Quantity" },
  { selector: "#promotionMinPurchase", label: "Min Purchase" },
  { selector: "#promotionDiscountPercent", label: "Discount (%)" },
  {
    selector: "#promotionMinPurchaseDescription",
    label: "Min Purchase Description",
  },
  { selector: "#promotionStartTime", label: "Start Time" },
  { selector: "#promotionEndTime", label: "End Time" },
  { selector: "#promotionTourIds", label: "Apply to Tours", isSelect: true },
];

function calculatePromotionCompletion() {
  let filled = 0;
  const missingFields = [];
  promotionRequiredFields.forEach(({ selector, label, isSelect }) => {
    const el = document.querySelector(selector);
    if (el) {
      if (isSelect) {
        // Kiểm tra cho Select2 và select thường
        let hasSelection = false;

        // Kiểm tra Select2
        if (
          typeof $ !== "undefined" &&
          $(el).hasClass("select2-hidden-accessible")
        ) {
          const select2Data = $(el).select2("data");
          hasSelection = select2Data && select2Data.length > 0;
        } else {
          // Kiểm tra select thường
          hasSelection = el.selectedOptions && el.selectedOptions.length > 0;
        }

        if (hasSelection) {
          filled++;
        } else {
          missingFields.push({ label, scrollTo: selector });
        }
      } else if (el.value.trim() !== "") {
        filled++;
      } else {
        missingFields.push({ label, scrollTo: selector });
      }
    } else {
      missingFields.push({ label, scrollTo: selector });
    }
  });
  const totalFields = promotionRequiredFields.length;
  const percent = Math.round((filled / totalFields) * 100);
  const badge = document.getElementById("promotionCompletionBadge");
  if (badge) {
    badge.innerText = `${percent}%`;
    badge.className = "badge ms-1 bg-" + (percent < 100 ? "danger" : "success");
  }
  const btn = document.getElementById("addPromotionBtn");
  if (btn) btn.disabled = percent < 100;
  const msg = document.getElementById("promotionMissingFieldsMsg");
  if (msg) {
    if (missingFields.length > 0) {
      msg.innerHTML =
        "⚠️ Missing: " +
        missingFields
          .map(
            ({ label, scrollTo }) =>
              `<a href=\"javascript:void(0)\" onclick=\"scrollToPromotionElement('${scrollTo}')\" class=\"text-danger fw-semibold text-decoration-underline me-1\">${label}</a>`
          )
          .join(", ");
    } else {
      msg.innerHTML = "";
    }
  }
}

function scrollToPromotionElement(selector) {
  const el = document.querySelector(selector);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("border", "border-3", "border-danger", "rounded");
    if (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) {
      el.focus({ preventScroll: true });
    }
    setTimeout(() => {
      el.classList.remove("border", "border-3", "border-danger", "rounded");
    }, 2500);
  }
}

function initAddPromotionPage() {
  // Gắn sự kiện input/change cho các trường
  promotionRequiredFields.forEach(({ selector, isSelect }) => {
    const el = document.querySelector(selector);
    if (el) {
      el.addEventListener("input", calculatePromotionCompletion);
      el.addEventListener("change", calculatePromotionCompletion);
    }
  });
  setTimeout(() => {
    calculatePromotionCompletion();
  }, 100);
  // Gán sự kiện cho nút Add Promotion
  const addBtn = document.getElementById("addPromotionBtn");
  if (addBtn) {
    addBtn.onclick = handleAddPromotion;
  }

  // Gán sự kiện cho nút Add All Tours
  const addAllBtn = document.getElementById("addAllToursBtn");
  if (addAllBtn) {
    addAllBtn.onclick = handleAddAllTours;
  }

  // Gán sự kiện cho nút Clear All
  const clearAllBtn = document.getElementById("clearAllToursBtn");
  if (clearAllBtn) {
    clearAllBtn.onclick = handleClearAllTours;
  }

  // Load danh sách tour khi click vào select (chỉ load 1 lần)
  const select = document.getElementById("promotionTourIds");
  if (select) {
    let loaded = false;
    select.addEventListener("focus", function () {
      if (!loaded) {
        loadPromotionTours();
        loaded = true;
      }
    });
    // Nếu muốn reload mỗi lần click, bỏ biến loaded và chỉ giữ loadPromotionTours();
  }
}

async function loadPromotionTours() {
  try {
    const select = document.getElementById("promotionTourIds");
    if (!select) return;
    select.innerHTML = "<option disabled>Loading...</option>";
    const token = localStorage.getItem("accessToken");
    let url = "";
    let headers = {};
    const role = getRoleFromToken(token);
    if (role === "admin") {
      url = "/tourify/api/tours";
      headers = { Authorization: `Bearer ${token}` };
    } else if (role === "sub_company") {
      const subCompanyId = getSubCompanyIdFromToken(token);
      url = `/tourify/api/tours/my-tours`;
      headers = { Authorization: `Bearer ${token}` };
    } else {
      select.innerHTML = "<option disabled>No permission</option>";
      return;
    }
    const res = await fetch(url, { headers });
    const result = await res.json();
    select.innerHTML = "";
    // Xử lý nhiều kiểu trả về
    let tours = [];
    if (Array.isArray(result.result)) {
      tours = result.result;
    } else if (Array.isArray(result.data)) {
      tours = result.data;
    } else if (Array.isArray(result)) {
      tours = result;
    } else {
      console.warn(
        "Không tìm thấy danh sách tour phù hợp trong API trả về",
        result
      );
    }
    if (Array.isArray(tours)) {
      tours
        .filter((tour) => (tour.status || "").toUpperCase() === "ACTIVE")
        .forEach((tour) => {
          const opt = document.createElement("option");
          opt.value = tour.tourId;
          opt.textContent = tour.tourName || tour.tourId;
          select.appendChild(opt);
        });
    }
    if (typeof $ !== "undefined" && select) {
      $(select).select2({
        width: "100%",
        placeholder: "Select tours...",
        dropdownParent: $(select).parent(),
        dropdownPosition: "below",
      });

      // Thêm sự kiện change cho Select2 để tính lại completion
      $(select).on("change", function () {
        calculatePromotionCompletion();
      });
    }
  } catch (e) {
    const select = document.getElementById("promotionTourIds");
    if (select)
      select.innerHTML = "<option disabled>Error loading tours</option>";
    console.error("❌ Promotion tour fetch error:", e);
  }
}

// Hàm xử lý nút Add All Tours
function handleAddAllTours() {
  const select = document.getElementById("promotionTourIds");
  if (!select) return;

  // Nếu đang sử dụng Select2
  if (
    typeof $ !== "undefined" &&
    $(select).hasClass("select2-hidden-accessible")
  ) {
    // Lấy tất cả options có sẵn
    const allOptions = $(select).find("option:not(:disabled)");
    const allValues = allOptions
      .map(function () {
        return this.value;
      })
      .get();

    // Chọn tất cả
    $(select).val(allValues).trigger("change");
  } else {
    // Cho select thường
    const options = select.querySelectorAll("option:not([disabled])");
    options.forEach((option) => {
      option.selected = true;
    });
    // Trigger change event
    select.dispatchEvent(new Event("change"));
  }

  // Tính lại completion
  calculatePromotionCompletion();

  // Hiển thị thông báo
  showPopup("success", "Success", "All tours have been added to the promotion");
}

// Hàm xử lý nút Clear All
function handleClearAllTours() {
  const select = document.getElementById("promotionTourIds");
  if (!select) return;

  // Nếu đang sử dụng Select2
  if (
    typeof $ !== "undefined" &&
    $(select).hasClass("select2-hidden-accessible")
  ) {
    $(select).val(null).trigger("change");
  } else {
    // Cho select thường
    const options = select.querySelectorAll("option");
    options.forEach((option) => {
      option.selected = false;
    });
    // Trigger change event
    select.dispatchEvent(new Event("change"));
  }

  // Tính lại completion
  calculatePromotionCompletion();

  // Hiển thị thông báo
  showPopup(
    "success",
    "Success",
    "All tours have been cleared from the promotion"
  );
}

async function handleAddPromotion() {
  try {
    // Lấy dữ liệu từ form
    const tourSelect = document.getElementById("promotionTourIds");
    const tourIds = Array.from(tourSelect.selectedOptions).map(
      (opt) => opt.value
    );

    // Validate required fields
    const code = document.getElementById("promotionCode").value.trim();
    const description = document
      .getElementById("promotionDescription")
      .value.trim();
    const quantity = document.getElementById("promotionQuantity").value;
    const minPurchase = document.getElementById("promotionMinPurchase").value;
    const discountPercent = document.getElementById(
      "promotionDiscountPercent"
    ).value;
    const minPurchaseDescription = document
      .getElementById("promotionMinPurchaseDescription")
      .value.trim();
    const startTime = document.getElementById("promotionStartTime").value;
    const endTime = document.getElementById("promotionEndTime").value;

    // Validation
    if (!code) {
      showPopup("error", "Error", "Promotion code is required");
      return;
    }
    if (!quantity || quantity <= 0) {
      showPopup("error", "Error", "Quantity must be greater than 0");
      return;
    }
    if (!discountPercent || discountPercent <= 0 || discountPercent > 100) {
      showPopup("error", "Error", "Discount percent must be between 1 and 100");
      return;
    }
    if (!startTime || !endTime) {
      showPopup("error", "Error", "Start time and end time are required");
      return;
    }
    if (new Date(startTime) >= new Date(endTime)) {
      showPopup("error", "Error", "End time must be after start time");
      return;
    }
    if (tourIds.length === 0) {
      showPopup("error", "Error", "Please select at least one tour");
      return;
    }

    // Prepare request data
    const requestData = {
      code: code,
      description: description,
      quantity: parseInt(quantity),
      minPurchase: minPurchase ? parseInt(minPurchase) : null,
      discountPercent: parseInt(discountPercent),
      startTime: startTime + "T00:00:00", // Thêm giờ 00:00:00 cho ngày bắt đầu
      endTime: endTime + "T23:59:59", // Thêm giờ 23:59:59 cho ngày kết thúc
      conditions: minPurchaseDescription || null,
      tourIds: tourIds,
    };

    // Get token
    const token = localStorage.getItem("accessToken");
    if (!token) {
      showPopup("error", "Error", "Authentication required");
      return;
    }

    // Call API
    const response = await fetch("/tourify/api/promotions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(requestData),
    });

    const result = await response.json();

    if (response.ok) {
      showPopup(
        "success",
        "Success",
        result.message || "Promotion created successfully"
      );
      // Reset form
      document.getElementById("promotionCode").value = "";
      document.getElementById("promotionDescription").value = "";
      document.getElementById("promotionQuantity").value = "";
      document.getElementById("promotionMinPurchase").value = "";
      document.getElementById("promotionDiscountPercent").value = "";
      document.getElementById("promotionMinPurchaseDescription").value = "";
      document.getElementById("promotionStartTime").value = "";
      document.getElementById("promotionEndTime").value = "";
      if (tourSelect) {
        tourSelect.innerHTML = "";
      }
      // Recalculate completion
      calculatePromotionCompletion();
    } else {
      showPopup(
        "error",
        "Error",
        result.message || "Failed to create promotion"
      );
    }
  } catch (error) {
    console.error("Error creating promotion:", error);
    showPopup("error", "Error", "An error occurred while creating promotion");
  }
}

function attachPromotionExcelImportEvents() {
  const input = document.getElementById("promotionExcelInput");
  const button = document.getElementById("btnImportPromotionExcel");
  if (!input || !button) return;

  button.addEventListener("click", () => input.click());

  input.addEventListener("change", async function () {
    const file = this.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/tourify/api/promotions/parse-excel", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        Swal.fire({ icon: "error", title: "Import failed", text: "Failed to parse Promotion Excel!" });
        return;
      }

      const promotions = await res.json();
      console.log("Excel promotions:", promotions);

      if (!Array.isArray(promotions) || promotions.length === 0) {
        Swal.fire({ icon: "warning", title: "No data", text: "Không có promotion nào trong file Excel!" });
        return;
      }

      await importMultiplePromotions(promotions);

      Swal.fire({
        icon: "success",
        title: "Completed!",
        text: `Đã import ${promotions.length} promotions thành công`
      });

    } catch (err) {
      console.error("Promotion Excel import error", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Có lỗi khi đọc file Excel."
      });
    }
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function waitForToursLoaded(selectEl, timeout = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    // Khi có hơn 1 option (không tính option disabled) thì coi như load xong
    const options = Array.from(selectEl.options)
      .filter(o => !o.disabled && o.value && o.value.trim() !== "");
    if (options.length > 0) return true;
    await sleep(500);
  }
  return false;
}

async function fillPromotionForm(p) {
  document.getElementById("promotionCode").value = p.code || "";
  document.getElementById("promotionDescription").value = p.description || "";
  document.getElementById("promotionQuantity").value = p.quantity || "";
  document.getElementById("promotionMinPurchase").value = p.minPurchase || "";
  document.getElementById("promotionDiscountPercent").value = p.discountPercent || "";
  document.getElementById("promotionMinPurchaseDescription").value = p.conditions || "";
  document.getElementById("promotionStartTime").value = convertExcelDate(p.startTime);
  document.getElementById("promotionEndTime").value = convertExcelDate(p.endTime);

  const tourSelect = document.getElementById("promotionTourIds");
  const addAllToursBtn = document.getElementById("addAllToursBtn");

  if (tourSelect && addAllToursBtn) {
    // Click container của select2, không phải select
    const select2Container = document.querySelector('#promotionTourIds + .select2');
    if (select2Container) {
      select2Container.click();
    } else {
      tourSelect.click();
    }

    // Chờ load options
    // Gọi loadPromotionTours trước khi chờ
    await loadPromotionTours();
    const loaded = await waitForToursLoaded(tourSelect);

    if (!loaded) {
      console.error("Tours not loaded in time");
      return;
    }

    // Click Add All Tours
    addAllToursBtn.click();

    // Đảm bảo tất cả được chọn
    Array.from(tourSelect.options).forEach(opt => opt.selected = true);
  }

  calculatePromotionCompletion();
}


function convertExcelDate(raw) {
  let str = raw.trim();
  if (str.includes("thg")) {
    const parts = str.split(/[\s-]+/);
    const day = parts[0];
    const month = parts[2];
    const year = parts[3];
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  } else if (str.includes("/")) {
    const parts = str.split("/");
    return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
  }
  return str;
}

async function importMultiplePromotions(promotions) {
  for (let i = 0; i < promotions.length; i++) {
    await fillPromotionForm(promotions[i]);

    // Sau khi fill xong, gọi API
    await handleAddPromotion();

    // Đợi thêm 2 giây trước khi thêm promotion tiếp theo
    await sleep(2000);
  }
}




// ==== LOAD USER AVATAR FOR NAVBAR ====
async function loadUserAvatarForNavbar() {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    updateNavbarAvatar("/static/images/avatar_default.jpg", "User");
    return;
  }
  try {
    const res = await fetch("/tourify/api/user/info", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      updateNavbarAvatar("/static/images/avatar_default.jpg", "User");
      return;
    }
    const data = await res.json();
    // API trả về { result: { ...user } }
    const user = data.result || {};
    const fullName = (user.firstName ? user.firstName : "") + (user.lastName ? " " + user.lastName : "");
    updateNavbarAvatar(user.avatar || "/static/images/avatar_default.jpg", fullName.trim() || "User");
  } catch (e) {
    updateNavbarAvatar("/static/images/avatar_default.jpg", "User");
  }
}

function updateNavbarAvatar(avatarUrl, fullName) {
  const defaultAvatar = "/static/images/avatar_default.jpg";
  const url = avatarUrl || defaultAvatar;
  const navbarAvatars = document.querySelectorAll(
    '.topbar img.rounded-circle, .topbar img[width="32"], .topbar img[height="32"], .navbar img, .top-navbar img'
  );

  navbarAvatars.forEach((avatar) => {
    if (avatar.tagName === "IMG") {
      avatar.src = url;
      avatar.onerror = function () {
        this.onerror = null;
        this.src = defaultAvatar;
      };
      avatar.alt = "User Avatar";
    } else {
      avatar.style.backgroundImage = `url(${url})`;
    }
  });

  // Hiển thị tên đầy đủ (firstName + lastName)
  const username = fullName || "User";
  const usernameElements = document.querySelectorAll(
    "#usernameDisplay, .username-display, .user-name, #sidebarUserName"
  );
  usernameElements.forEach((element) => {
    if (element) {
      element.textContent = username;
    }
  });
}

// Tích hợp vào loadPage
const originalLoadPage = loadPage;
loadPage = function (pageKey) {
  originalLoadPage(pageKey);
  if (pageKey === "addPromotion") {
    setTimeout(() => {
      initAddPromotionPage();
      attachPromotionExcelImportEvents(); // GỌI THÊM Ở ĐÂY
    }, 0);
  }

  // Load avatar cho navbar
  setTimeout(loadUserAvatarForNavbar, 100);
};


// ==== UTILITY FUNCTIONS FOR AVATAR ====
// Hàm để refresh avatar (có thể gọi từ console hoặc khi cần)
function refreshNavbarAvatar() {
  loadUserAvatarForNavbar();
}

// Hàm để kiểm tra xem avatar đã được load chưa
function isAvatarLoaded() {
  const avatarElements = document.querySelectorAll(
    ".topbar img.rounded-circle"
  );
  return (
    avatarElements.length > 0 &&
    avatarElements[0].src !== "https://randomuser.me/api/portraits/men/32.jpg"
  );
}

// Place Management Functions
let placesData = [];
let currentPlacePage = 0;
let placePageSize = 10;
let editingPlaceId = null;
let currentSearchTerm = '';

// Initialize Place page
function initPlacesPage() {
  loadPlaces();
  setupPlaceEventListeners();
}

// Load places from API
async function loadPlaces() {
  try {
    const searchParam = currentSearchTerm ? `&search=${encodeURIComponent(currentSearchTerm)}` : '';
    const response = await fetch('/tourify/api/place/paged?page=' + currentPlacePage + '&size=' + placePageSize + searchParam);
    const data = await response.json();

    if (data.code === 1000) {
      placesData = data.result.content || [];
      renderPlacesTable();
      renderPlacePagination(data.result);
    } else {
      console.error('Failed to load places:', data.message);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load places'
      });
    }
  } catch (error) {
    console.error('Error loading places:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Network error while loading places'
    });
  }
}

// Render places table
function renderPlacesTable() {
  const tbody = document.getElementById("placeTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  if (placesData.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted py-4">
          <i class="bi bi-inbox fs-1 d-block mb-2"></i>
          ${currentSearchTerm ? 'No places found matching your search' : 'No places found'}
        </td>
      </tr>
    `;
    return;
  }

  placesData.forEach((place) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><input type="checkbox" class="place-checkbox" value="${place.placeId
      }"></td>
      <td>
        <div class="d-flex align-items-center gap-2">
          <img src="${place.image || "https://via.placeholder.com/40x40?text=IMG"
      }" 
               class="rounded" width="40" height="40" 
               style="object-fit:cover; border:1.5px solid #ddd;">
          <div>
            <div class="fw-semibold lh-sm mb-1">${place.placeName}</div>
          </div>
        </div>
      </td>
      <td class="text-break">${place.placeDescription || "-"}</td>
      <td>
        <span class="badge bg-warning text-dark">
          <i class="bi bi-star-fill me-1"></i>${place.rating || "N/A"}
        </span>
      </td>
      <td class="text-break">${place.gpsCoordinates || "-"}</td>
      <td>
        <div class="btn-group btn-group-sm">
          <button class="btn btn-outline-primary" onclick="editPlace('${place.placeId
      }')" title="Edit">
            <i class="bi bi-pencil"></i>
          </button>
          <button class="btn btn-outline-danger" onclick="deletePlace('${place.placeId
      }')" title="Delete">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Render place pagination
function renderPlacePagination(pageData) {
  const paginationInfo = document.getElementById("placePaginationInfo");
  const pagination = document.getElementById("placePagination");

  if (paginationInfo) {
    const start = currentPlacePage * placePageSize + 1;
    const end = Math.min(start + placePageSize - 1, pageData.totalElements);
    paginationInfo.textContent = `Showing ${start}-${end} from ${pageData.totalElements}`;
  }

  if (pagination) {
    pagination.innerHTML = "";

    // Previous button
    const prevLi = document.createElement("li");
    prevLi.className = `page-item-mint ${currentPlacePage === 0 ? "disabled" : ""
      }`;
    prevLi.innerHTML = "<span>&lt;</span>";
    if (currentPlacePage > 0) {
      prevLi.onclick = () => changePlacePage(currentPlacePage - 1);
    }
    pagination.appendChild(prevLi);

    // Page numbers
    const totalPages = pageData.totalPages;
    const startPage = Math.max(0, currentPlacePage - 1);
    const endPage = Math.min(totalPages, startPage + 3);

    for (let i = startPage; i < endPage; i++) {
      const pageLi = document.createElement("li");
      pageLi.className = `page-item-mint ${i === currentPlacePage ? "active" : ""
        }`;
      pageLi.innerHTML = `<span>${i + 1}</span>`;
      pageLi.onclick = () => changePlacePage(i);
      pagination.appendChild(pageLi);
    }

    // Next button
    const nextLi = document.createElement("li");
    nextLi.className = `page-item-mint ${currentPlacePage >= totalPages - 1 ? "disabled" : ""
      }`;
    nextLi.innerHTML = "<span>&gt;</span>";
    if (currentPlacePage < totalPages - 1) {
      nextLi.onclick = () => changePlacePage(currentPlacePage + 1);
    }
    pagination.appendChild(nextLi);
  }
}

// Change place page
function changePlacePage(newPage) {
  currentPlacePage = newPage;
  loadPlaces();
}

// Setup place event listeners
function setupPlaceEventListeners() {
  // Search functionality
  const searchInput = document.getElementById("placeSearchInput");
  if (searchInput) {
    searchInput.addEventListener('input', debounce(function () {
      currentSearchTerm = this.value.trim();
      currentPlacePage = 0; // Reset to first page when searching
      loadPlaces();
    }, 500));
  }

  // Select all functionality
  const selectAllCheckbox = document.getElementById("selectAllPlaces");
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener("change", function () {
      const checkboxes = document.querySelectorAll(".place-checkbox");
      checkboxes.forEach((checkbox) => {
        checkbox.checked = this.checked;
      });
      updateDeleteSelectedButton();
    });
  }

  // Individual checkbox functionality
  document.addEventListener('change', function (e) {
    if (e.target.classList.contains('place-checkbox')) {
      updateSelectAllCheckbox();
      updateDeleteSelectedButton();
    }
  });
}

// Update select all checkbox
function updateSelectAllCheckbox() {
  const selectAllCheckbox = document.getElementById('selectAllPlaces');
  const checkboxes = document.querySelectorAll('.place-checkbox');
  const checkedCheckboxes = document.querySelectorAll('.place-checkbox:checked');

  if (checkboxes.length === 0) {
    selectAllCheckbox.checked = false;
    selectAllCheckbox.indeterminate = false;
  } else if (checkedCheckboxes.length === 0) {
    selectAllCheckbox.checked = false;
    selectAllCheckbox.indeterminate = false;
  } else if (checkedCheckboxes.length === checkboxes.length) {
    selectAllCheckbox.checked = true;
    selectAllCheckbox.indeterminate = false;
  } else {
    selectAllCheckbox.checked = false;
    selectAllCheckbox.indeterminate = true;
  }
}

// Update delete selected button visibility
function updateDeleteSelectedButton() {
  const deleteBtn = document.getElementById('deleteSelectedPlacesBtn');
  const checkedCheckboxes = document.querySelectorAll('.place-checkbox:checked');

  if (checkedCheckboxes.length > 0) {
    deleteBtn.style.display = 'inline-block';
    deleteBtn.textContent = `Delete Selected (${checkedCheckboxes.length})`;
  } else {
    deleteBtn.style.display = 'none';
  }
}

// Delete selected places
async function deleteSelectedPlaces() {
  const checkedCheckboxes = document.querySelectorAll('.place-checkbox:checked');
  if (checkedCheckboxes.length === 0) {
    Swal.fire({
      icon: 'warning',
      title: 'Warning',
      text: 'Please select places to delete'
    });
    return;
  }

  const placeIds = Array.from(checkedCheckboxes).map(cb => cb.value);

  const result = await showConfirmDialog({
    title: 'Confirm Delete',
    text: `Are you sure you want to delete ${placeIds.length} selected place(s)?`,
    confirmButtonText: 'Yes, delete them!'
  });

  if (!result.isConfirmed) {
    return;
  }

  const token = localStorage.getItem('accessToken');
  if (!token) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Please login to continue'
    });
    return;
  }

  try {
    const response = await fetch('/tourify/api/place/bulk', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(placeIds)
    });

    const data = await response.json();

    if (data.code === 1000) {
      showSwalPopup({
        icon: 'success',
        title: 'Success',
        text: `Successfully deleted ${placeIds.length} place(s)`
      });
      loadPlaces(); // Reload the list
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: data.message || 'Failed to delete places'
      });
    }
  } catch (error) {
    console.error('Error deleting places:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Network error while deleting places'
    });
  }
}

// Initialize place modal
function initPlaceModal(placeId = null) {
  editingPlaceId = placeId;
  const modal = document.getElementById("placeModal");
  const modalLabel = document.getElementById("placeModalLabel");
  const saveBtn = document.getElementById("savePlaceBtn");

  if (placeId) {
    // Edit mode
    modalLabel.textContent = "Edit Place";
    saveBtn.textContent = "Update Place";
    loadPlaceForEdit(placeId);
  } else {
    // Add mode
    modalLabel.textContent = "Add New Place";
    saveBtn.textContent = "Save Place";
    clearPlaceForm();
  }
}

// Load place data for editing
async function loadPlaceForEdit(placeId) {
  try {
    const response = await fetch(`/tourify/api/place/${placeId}`);
    const data = await response.json();

    if (data.code === 1000) {
      const place = data.result;
      document.getElementById("placeName").value = place.placeName || "";
      document.getElementById("placeDescription").value =
        place.placeDescription || "";
      document.getElementById("placeImage").value = place.image || "";
      document.getElementById("placeRating").value = place.rating || 5.0;
      document.getElementById("placeGpsCoordinates").value =
        place.gpsCoordinates || "";
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load place data'
      });
    }
  } catch (error) {
    console.error('Error loading place:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Network error while loading place'
    });
  }
}

// Clear place form
function clearPlaceForm() {
  document.getElementById("placeName").value = "";
  document.getElementById("placeDescription").value = "";
  document.getElementById("placeImage").value = "";
  document.getElementById("placeRating").value = "5.0";
  document.getElementById("placeGpsCoordinates").value = "";
}

// Save place (create or update)
async function savePlace() {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Please login to continue'
    });
    return;
  }

  const placeData = {
    placeName: document.getElementById("placeName").value.trim(),
    placeDescription: document.getElementById("placeDescription").value.trim(),
    image: document.getElementById("placeImage").value.trim(),
    rating: parseFloat(document.getElementById("placeRating").value),
    gpsCoordinates: document.getElementById("placeGpsCoordinates").value.trim(),
  };

  // Validation
  if (!placeData.placeName) {
    Swal.fire({
      icon: 'error',
      title: 'Validation Error',
      text: 'Place name is required'
    });
    return;
  }

  try {
    const url = editingPlaceId
      ? `/tourify/api/place/${editingPlaceId}`
      : "/tourify/api/place";

    const method = editingPlaceId ? "PUT" : "POST";

    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(placeData),
    });

    const data = await response.json();

    if (data.code === 1000) {
      showSwalPopup({
        icon: 'success',
        title: 'Success',
        text: editingPlaceId ? 'Place updated successfully' : 'Place created successfully'
      });

      // Close modal
      const modal = bootstrap.Modal.getInstance(
        document.getElementById("placeModal")
      );
      if (modal) {
        modal.hide();
      }

      // Reload places
      loadPlaces();
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: data.message || 'Operation failed'
      });
    }
  } catch (error) {
    console.error('Error saving place:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Network error while saving place'
    });
  }
}

// Edit place
function editPlace(placeId) {
  initPlaceModal(placeId);
  const modal = new bootstrap.Modal(document.getElementById("placeModal"));
  modal.show();
}

// Delete place
async function deletePlace(placeId) {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Please login to continue'
    });
    return;
  }

  // Confirm deletion
  const result = await showConfirmDialog({
    title: 'Confirm Delete',
    text: 'Are you sure you want to delete this place?',
    confirmButtonText: 'Yes, delete it!'
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    const response = await fetch(`/tourify/api/place/${placeId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (data.code === 1000) {
      showSwalPopup({
        icon: 'success',
        title: 'Success',
        text: 'Place deleted successfully'
      });
      loadPlaces();
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: data.message || 'Failed to delete place'
      });
    }
  } catch (error) {
    console.error('Error deleting place:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Network error while deleting place'
    });
  }
}

// Debounce utility function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func.apply(this, args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// === GOOGLE MAPS PICKER FOR PLACE (có search box) ===
let map, marker, selectedLatLng, autocomplete;

function openMapModal() {
  const modal = new bootstrap.Modal(document.getElementById('mapModal'));
  modal.show();

  setTimeout(() => {
    const gpsInput = document.getElementById('placeGpsCoordinates').value.trim();
    let lat = 10.762622, lng = 106.660172;
    if (gpsInput && gpsInput.includes(',')) {
      const [latStr, lngStr] = gpsInput.split(',');
      lat = parseFloat(latStr) || lat;
      lng = parseFloat(lngStr) || lng;
    }

    if (!map) {
      map = new google.maps.Map(document.getElementById('googleMap'), {
        center: { lat, lng },
        zoom: 13,
      });
      marker = new google.maps.Marker({
        position: { lat, lng },
        map: map,
        draggable: true,
      });
      map.addListener('click', function (e) {
        placeMarker(e.latLng);
      });
      marker.addListener('dragend', function (e) {
        placeMarker(e.latLng);
      });
      // Tích hợp search box
      const input = document.getElementById('mapSearchBox');
      autocomplete = new google.maps.places.Autocomplete(input, {
        types: ['geocode'],
        componentRestrictions: { country: 'vn' }
      });
      autocomplete.bindTo('bounds', map);
      autocomplete.addListener('place_changed', function () {
        const place = autocomplete.getPlace();
        if (!place.geometry) return;
        map.panTo(place.geometry.location);
        map.setZoom(16);
        placeMarker(place.geometry.location);
      });
    } else {
      map.setCenter({ lat, lng });
      marker.setPosition({ lat, lng });
      document.getElementById('mapSearchBox').value = '';
    }
    selectedLatLng = { lat, lng };
  }, 300);
}

function placeMarker(latLng) {
  marker.setPosition(latLng);
  selectedLatLng = { lat: latLng.lat(), lng: latLng.lng() };
}

function confirmMapLocation() {
  if (selectedLatLng) {
    document.getElementById('placeGpsCoordinates').value =
      selectedLatLng.lat.toFixed(6) + ',' + selectedLatLng.lng.toFixed(6);
  }
  const modal = bootstrap.Modal.getInstance(document.getElementById('mapModal'));
  if (modal) modal.hide();
}

async function deleteBooking(bookingId) {
  const token = localStorage.getItem("accessToken");
  if (!token) return Swal.fire("Error", "Please login", "error");

  const result = await Swal.fire({
    title: "Confirm Delete",
    text: "Do you really want to delete this booking?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!"
  });

  if (!result.isConfirmed) return;

  try {
    const response = await fetch(`/tourify/api/booking/${bookingId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await response.json();
    if (data.code === 1000) {
      Swal.fire("Success", "Booking deleted", "success");
      loadBookings();
    } else {
      Swal.fire("Error", data.message, "error");
    }
  } catch (err) {
    Swal.fire("Error", "Network error", "error");
  }
}

let bookingData = [];
let filteredBookingData = [];
let currentBookingPage = 1;
let bookingPageSize = 5;

function renderBookingTable() {
  const tbody = document.getElementById("bookingTableBody");
  if (!tbody) return;

  const role = getUserRole();
  const isAdmin = role === 'admin';

  // Apply search filter
  const searchInput = document.getElementById('bookingSearchInput');
  const query = searchInput ? searchInput.value.toLowerCase() : "";
  filteredBookingData = bookingData.filter(b => 
    (b.tourName || "").toLowerCase().includes(query) || 
    (b.status || "").toLowerCase().includes(query) ||
    (b.dayStart || "").toLowerCase().includes(query)
  );

  // Pagination logic
  const totalItems = filteredBookingData.length;
  const totalPages = Math.ceil(totalItems / bookingPageSize) || 1;
  if (currentBookingPage > totalPages) currentBookingPage = totalPages;
  if (currentBookingPage < 1) currentBookingPage = 1;

  const startIndex = (currentBookingPage - 1) * bookingPageSize;
  const endIndex = startIndex + bookingPageSize;
  const pageData = filteredBookingData.slice(startIndex, endIndex);

  tbody.innerHTML = pageData.length === 0
      ? `<tr><td colspan="${isAdmin ? 5 : 6}" class="text-center text-muted py-4"><i class="bi bi-inbox fs-1 d-block mb-2"></i>No bookings found</td></tr>`
      : pageData.map((b) => `
        <tr>
          <td>${b.tourName}</td>
          <td>${b.dayStart}</td>
          <td>${b.createdAt}</td>
          <td><span class="badge bg-info">${b.status}</span></td>
          <td>${new Intl.NumberFormat('vi-VN').format(b.totalPrice)} đ</td>
          ${isAdmin ? '' : `
          <td>
            <div class="btn-group btn-group-sm">
              <button class="btn btn-outline-danger" onclick="deleteBooking('${b.bookingId}')">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </td>
          `}
        </tr>
      `).join('');

  const actionTh = document.getElementById("bookingActionHeader");
  if (actionTh) {
      actionTh.style.display = isAdmin ? 'none' : 'table-cell';
  }

  renderBookingPagination(totalPages, totalItems);
}

function renderBookingPagination(totalPages, totalItems) {
  const paginationUl = document.getElementById("bookingPagination");
  const infoDiv = document.getElementById("bookingPaginationInfo");
  if (!paginationUl || !infoDiv) return;

  if (totalItems === 0) {
    infoDiv.textContent = "Showing 0-0 of 0";
    paginationUl.innerHTML = "";
    return;
  }

  const start = (currentBookingPage - 1) * bookingPageSize + 1;
  const end = Math.min(currentBookingPage * bookingPageSize, totalItems);
  infoDiv.textContent = `Showing ${start}-${end} of ${totalItems}`;

  let lis = "";
  // Prev button
  lis += `<li class="page-item ${currentBookingPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="javascript:void(0)" onclick="changeBookingPage(${currentBookingPage - 1})">Trang trước</a>
          </li>`;

  for (let i = 1; i <= totalPages; i++) {
    lis += `<li class="page-item ${currentBookingPage === i ? 'active' : ''}">
              <a class="page-link" href="javascript:void(0)" onclick="changeBookingPage(${i})">${i}</a>
            </li>`;
  }

  // Next button
  lis += `<li class="page-item ${currentBookingPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="javascript:void(0)" onclick="changeBookingPage(${currentBookingPage + 1})">Trang sau</a>
          </li>`;

  paginationUl.innerHTML = lis;
}

function changeBookingPage(page) {
  currentBookingPage = page;
  renderBookingTable();
}

async function loadBookings() {
  try {
    const token = localStorage.getItem("accessToken");
    if (!token) throw new Error("Missing token");

    const response = await fetch("/tourify/api/booking", {
      headers: {Authorization: `Bearer ${token}`},
    });

    const data = await response.json();
    if (data.code === 1000) {
      bookingData = data.result || [];
      // Sort by latest created first and limit to max 15 (3 pages * 5)
      bookingData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      bookingData = bookingData.slice(0, 15);
      renderBookingTable();
      // renderBookingPagination(); // nếu cần
    } else {
      Swal.fire("Error", data.message, "error");
    }
  } catch (err) {
    console.error(err);
    Swal.fire("Error", "Failed to load bookings", "error");
  }
}

function initBookingsPage() {
  loadBookings();
  // search input debounce nếu cần
}

// ======================= CATEGORIES PAGE LOGIC ==========================
let categoriesData = [];

function initCategoriesPage() {
  loadCategories();
}

async function loadCategories() {
  const token = localStorage.getItem("accessToken");
  if (!token) return;

  try {
    const res = await fetch("/tourify/api/categories", {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    if (res.ok) {
      const data = await res.json();
      categoriesData = data || []; // The API returns a List directly
      renderCategoriesTable();
    }
  } catch (error) {
    console.error("Error loading categories:", error);
  }
}

function renderCategoriesTable() {
  const tbody = document.getElementById("categoryTableBody");
  if (!tbody) return;

  if (categoriesData.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">No categories found</td></tr>`;
    return;
  }

  tbody.innerHTML = categoriesData.map(cat => `
    <tr>
      <td><input type="checkbox" data-id="${cat.categoryId}"></td>
      <td class="fw-semibold">${cat.categoryName}</td>
      <td><span class="badge bg-success-subtle text-success">Active</span></td>
      <td>-</td>
      <td>-</td>
      <td>
        <button class="btn btn-sm btn-outline-primary" title="Edit"><i class="bi bi-pencil"></i></button>
      </td>
    </tr>
  `).join('');
}

// ==========================================
// DASHBOARD OVERVIEW RENDER LOGIC
// ==========================================
async function initDashboardOverview() {
  const token = localStorage.getItem("accessToken");
  if (!token) return;
  const payload = parseJwt(token) || {};
  const role = payload.role ? payload.role.toLowerCase() : "";
  const subCompanyId = role === "sub_company" ? payload.userId : "";
  
  const roleGreetingDashboard = role === "sub_company" ? "Tour Company" : (role === "admin" ? "Admin" : (role || "User"));
  const welcomeNameEl = document.getElementById("welcomeUserName");
  if (welcomeNameEl) welcomeNameEl.textContent = roleGreetingDashboard;

  try {
    // 1. Total Active Tours
    const tourUrl = `/tourify/api/revenue/active-tours/count${subCompanyId ? '?subCompanyId='+subCompanyId : ''}`;
    fetch(tourUrl, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        if(data.code === 1000) document.getElementById("tourCount").innerHTML = `<span class="kpi-value">${data.result || 0}</span>`;
      });

    // 2. All Bookings (For Total Booking, Revenue, and Recent Bookings)
    fetch('/tourify/api/booking', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        const bookings = data.result || [];
        document.getElementById("bookingCount").innerHTML = `<span class="kpi-value">${bookings.length}</span>`;
        
        // Calculate Total Revenue
        let totalRevenue = 0;
        bookings.forEach(b => {
          totalRevenue += (b.totalPrice || 0);
        });
        document.getElementById("revenueCount").innerHTML = `<span class="kpi-value">${totalRevenue.toLocaleString('vi-VN')} đ</span>`;
        
        // Get DOM elements for KPI cards
        const customerEl = document.getElementById("customerCount");
        const companyEl = document.getElementById("companyCount");

        if (role === "admin") {
          fetch('/tourify/api/user', { headers: { Authorization: `Bearer ${token}` } })
            .then(res => res.json())
            .then(userData => {
              if (userData.code === 1000 || userData.result) {
                const users = userData.result || [];
                const companiesCount = users.filter(u => u.role && u.role.toUpperCase() === "SUB_COMPANY").length;
                const customersCount = users.filter(u => u.role && u.role.toUpperCase() === "USER").length;
                if(companyEl) companyEl.innerHTML = `<span class="kpi-value">${companiesCount}</span>`;
                if(customerEl) customerEl.innerHTML = `<span class="kpi-value">${customersCount}</span>`;
              }
            }).catch(e => {
              if(companyEl) companyEl.innerHTML = `<span class="kpi-value">—</span>`;
              if(customerEl) customerEl.innerHTML = `<span class="kpi-value">—</span>`;
            });
        } else if (role === "sub_company") {
          // If sub_company, hide the companies and customers cards as they are not needed
          const companyCard = companyEl?.closest('.col');
          if (companyCard) companyCard.style.display = 'none';
          const customerCard = customerEl?.closest('.col');
          if (customerCard) customerCard.style.display = 'none';
        }

        // Render Recent Bookings (Take last 5)
        const recentTbody = document.querySelector("#recentBookingTable tbody");
        if(recentTbody) {
          const recent = bookings.slice(-5).reverse();
          if(recent.length === 0) {
            recentTbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted">No recent bookings</td></tr>';
          } else {
            recentTbody.innerHTML = recent.map(b => `
              <tr>
                <td><input type="checkbox"></td>
                <td class="text-primary fw-semibold">#${b.bookingId.substring(0,6).toUpperCase()}</td>
                <td>${b.tourName || 'Unknown Tour'}</td>
                <td>${b.userName || 'Customer'}</td>
                <td class="fw-bold text-success">${b.totalPrice ? b.totalPrice.toLocaleString('vi-VN') + ' đ' : '-'}</td>
                <td><span class="badge bg-primary-subtle text-primary">Paid</span></td>
                <td><span class="badge bg-success-subtle text-success">${b.status}</span></td>
                <td class="text-end"><button class="btn btn-sm btn-outline-secondary"><i class="bi bi-eye"></i></button></td>
              </tr>
            `).join('');
          }
        }
      });

    // 3. Top Booked Tours
    const topUrl = `/tourify/api/revenue/top-booked?limit=5${subCompanyId ? '&subCompanyId='+subCompanyId : ''}`;
    fetch(topUrl, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        const topTbody = document.querySelector("#topTourTable tbody");
        if(topTbody) {
          const topTours = data.result || [];
          if(topTours.length === 0) {
            topTbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No data available</td></tr>';
          } else {
            topTbody.innerHTML = topTours.map(t => `
              <tr>
                <td class="fw-semibold">${t.tourName}</td>
                <td>${t.bookingCount} bookings</td>
                <td>${t.totalRevenue ? t.totalRevenue.toLocaleString('vi-VN') + ' đ' : '-'}</td>
                <td><span class="badge bg-success">Active</span></td>
              </tr>
            `).join('');
          }
        }
      });

    // 4. Sales by Companies 
    const salesList = document.getElementById("salesCompanyList");
    if(salesList && role !== "sub_company") {
       // Fetch top companies logic would go here if backend supported it, rendering static list for now as placeholder
       salesList.innerHTML = `
         <li class="list-group-item d-flex justify-content-between align-items-center px-0 border-0">
           <div class="d-flex align-items-center gap-2">
             <div class="icon-wrap bg-primary-subtle text-primary" style="width:32px;height:32px;"><i class="bi bi-building"></i></div>
             <span class="fw-semibold">Công ty Test</span>
           </div>
           <span class="fw-bold text-success">Active</span>
         </li>
         <li class="list-group-item d-flex justify-content-between align-items-center px-0 border-0">
           <div class="d-flex align-items-center gap-2">
             <div class="icon-wrap bg-warning-subtle text-warning" style="width:32px;height:32px;"><i class="bi bi-building"></i></div>
             <span class="fw-semibold">Danang Travel</span>
           </div>
           <span class="fw-bold text-success">Active</span>
         </li>
       `;
    } else if (salesList) {
       salesList.innerHTML = '<li class="list-group-item text-muted border-0 px-0">You are viewing your own company dashboard stats.</li>';
    }

  } catch(e) {
    console.error("Error loading dashboard overview:", e);
  }
}

// ===================== REPORTS MANAGEMENT =====================
function initReportsPage() {
  const tbody = document.getElementById("reportsTbody");
  if (!tbody) return;

  const token = localStorage.getItem("accessToken");
  const payload = token ? parseJwt(token) : {};
  const adminId = payload.userId;

  async function loadReports() {
    try {
      const res = await fetch("/tourify/api/report-tours?page=0&size=100", {
        headers: { "Authorization": "Bearer " + token }
      });
      if (res.ok) {
        const data = await res.json();
        renderReports(data);
      } else {
        tbody.innerHTML = '<tr><td colspan="7" class="text-danger text-center">Failed to load reports.</td></tr>';
      }
    } catch (e) {
      tbody.innerHTML = '<tr><td colspan="7" class="text-danger text-center">Error loading reports.</td></tr>';
    }
  }

  window.resolveReport = async function(id) {
    Swal.fire({
      title: "Xác nhận xử lý?",
      text: "Bạn có chắc chắn đã xử lý xong báo cáo này không?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#198754",
      confirmButtonText: "Có, đã xử lý",
      cancelButtonText: "Hủy"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`/tourify/api/report-tours/${id}/resolve?adminUserId=${adminId}`, {
            method: "PUT",
            headers: { "Authorization": "Bearer " + token }
          });
          if (res.ok) {
            Swal.fire("Thành công!", "Đã cập nhật trạng thái báo cáo.", "success");
            loadReports();
          } else {
            Swal.fire("Lỗi!", "Không thể xử lý báo cáo.", "error");
          }
        } catch(e) { Swal.fire("Lỗi!", "Đã xảy ra lỗi.", "error"); }
      }
    });
  };

  window.deleteReport = async function(id) {
    Swal.fire({
      title: "Xác nhận xóa?",
      text: "Bạn có chắc chắn muốn xóa vĩnh viễn báo cáo này không?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Có, xóa ngay",
      cancelButtonText: "Hủy"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`/tourify/api/report-tours/${id}?adminUserId=${adminId}`, {
            method: "DELETE",
            headers: { "Authorization": "Bearer " + token }
          });
          if (res.ok) {
            Swal.fire("Đã xóa!", "Báo cáo đã bị xóa.", "success");
            loadReports();
          } else {
            Swal.fire("Lỗi!", "Không thể xóa báo cáo.", "error");
          }
        } catch(e) { Swal.fire("Lỗi!", "Đã xảy ra lỗi.", "error"); }
      }
    });
  };

  function renderReports(reports) {
    if (!reports || reports.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No reports found.</td></tr>';
      return;
    }
    
    tbody.innerHTML = reports.map((r, index) => {
      let statusBadge = '';
      if (r.status === 'PENDING') statusBadge = '<span class="badge bg-warning text-dark">Pending</span>';
      else if (r.status === 'RESOLVED') statusBadge = '<span class="badge bg-success">Resolved</span>';
      else statusBadge = `<span class="badge bg-secondary">${r.status}</span>`;

      return `
        <tr>
          <td>${index + 1}</td>
          <td>
            <a href="/tourify/tourDetail?id=${r.tourId}" target="_blank" class="btn btn-sm btn-outline-primary rounded-pill px-3" title="View Tour">
              <i class="bi bi-eye me-1"></i>View
            </a>
          </td>
          <td>${r.userName || r.userId}</td>
          <td>${r.reasonCode}</td>
          <td>${r.description || '-'}</td>
          <td>${statusBadge}</td>
          <td>
            ${r.status === 'PENDING' ? `
              <button class="btn btn-sm btn-success me-1" onclick="resolveReport(${r.reportId})" title="Resolve">
                <i class="bi bi-check-circle"></i>
              </button>
            ` : ''}
            <button class="btn btn-sm btn-danger" onclick="deleteReport(${r.reportId})" title="Delete">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  loadReports();
}

// ==================== SEARCH & CREATE CATEGORY ====================
async function saveCategory() {
  const catName = document.getElementById('newCategoryName').value.trim();
  const catDesc = document.getElementById('newCategoryDesc').value.trim();
  
  if(!catName) {
    Swal.fire('Error', 'Vui lòng nhập tên category', 'error');
    return;
  }
  
  try {
    const token = localStorage.getItem('accessToken');
    const res = await fetch('/tourify/api/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({ categoryName: catName, categoryDescription: catDesc })
    });
    
    if(res.ok) {
      Swal.fire('Thành công', 'Category đã được thêm', 'success');
      const catModal = bootstrap.Modal.getInstance(document.getElementById('catModal'));
      if(catModal) catModal.hide();
      document.getElementById('newCategoryName').value = '';
      document.getElementById('newCategoryDesc').value = '';
      loadCategories(); // reload table
    } else {
      Swal.fire('Lỗi', 'Không thể thêm category', 'error');
    }
  } catch(e) {
    Swal.fire('Lỗi', 'Có lỗi xảy ra', 'error');
  }
}

function filterCategories() {
  const query = document.getElementById('categorySearchInput').value.toLowerCase();
  const rows = document.querySelectorAll('#categoryTableBody tr');
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(query) ? '' : 'none';
  });
}

function filterAccounts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const rows = document.querySelectorAll('#accountsTableBody tr, #subCompanyTableBody tr');
  rows.forEach(row => {
    if(row.children.length > 1) { // Not the "Loading" row
      const text = row.innerText.toLowerCase();
      row.style.display = text.includes(query) ? '' : 'none';
    }
  });
}

function filterBookings() {
  currentBookingPage = 1; // reset về trang 1
  renderBookingTable();
}

function filterSellerTours() {
  const query = document.getElementById('sellerSearch').value.toLowerCase();
  const rows = document.querySelectorAll('#sellerTourTableBody tr');
  rows.forEach(row => {
    if(row.children.length > 1) {
      const text = row.innerText.toLowerCase();
      row.style.display = text.includes(query) ? '' : 'none';
    }
  });
}

// ==================== EDIT TOUR ====================
window.editingTourId = null;

async function editTour(tourId) {
  try {
    const token = localStorage.getItem("accessToken");
    const response = await fetch(`/tourify/api/tours/${tourId}`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    
    if (response.ok) {
      const data = await response.json();
      const tour = data.result || data;

      // Navigate to addTour page
      loadPage('addTour');
      
      // Wait a bit for DOM to render if necessary
      setTimeout(() => {
        window.editingTourId = tour.tourId;
        document.getElementById('addTourBtn').innerText = "Update Tour";
        
        // Fill fields
        document.getElementById('productName').value = tour.tourName || "";
        document.getElementById('productDescription').value = tour.description || "";
        document.getElementById('basePrice').value = tour.price || "";
        document.getElementById('minPeople').value = tour.minPeople || "";
        document.getElementById('maxPeople').value = tour.maxPeople || "";
        document.getElementById('duration').value = tour.duration || "";
        
        // Match status map
        const statusReverseMap = { "DRAFT": "Draft", "ACTIVE": "Published", "INACTIVE": "Pending Review" };
        const statusSelect = document.getElementById('statusSelect');
        if (statusSelect) statusSelect.value = statusReverseMap[tour.status] || "Draft";
        
        if (tour.place && tour.place.placeId) document.getElementById('place').value = tour.place.placeId;
        if (tour.category && tour.category.categoryId) document.getElementById('categorySelect').value = tour.category.categoryId;
        
        if (tour.startDate) {
          // tour.startDate might be full datetime, slice to YYYY-MM-DD
          document.getElementById('startDate').value = tour.startDate.substring(0, 10);
        }
        
        document.getElementById('repeatTimes').value = tour.repeatTimes || 1;
        document.getElementById('repeatCycle').value = tour.repeatCycle || 1;
        
        // Image preview
        if (tour.thumbnail) {
          const preview = document.getElementById('imagePreview');
          preview.innerHTML = `<div class="media-item">
                               <img src="${tour.thumbnail}">
                               <button type="button" class="btn btn-sm btn-danger remove-btn" onclick="this.parentElement.remove()">X</button>
                             </div>`;
        }
        
        // Services & Activities - simple approach, just try to select
        if (tour.services) {
          const serviceSelect = document.getElementById('servicesSelect');
          const serviceIds = tour.services.map(s => s.serviceId);
          Array.from(serviceSelect.options).forEach(opt => {
            opt.selected = serviceIds.includes(opt.value);
          });
          if($(serviceSelect).data('select2')) $(serviceSelect).trigger('change');
        }
        
        if (tour.activities) {
          const actSelect = document.getElementById('activitiesSelect');
          const actIds = tour.activities.map(a => a.activityId);
          Array.from(actSelect.options).forEach(opt => {
            opt.selected = actIds.includes(opt.value);
          });
          if($(actSelect).data('select2')) $(actSelect).trigger('change');
        }
        
      }, 300);
    }
  } catch (err) {
    console.error("Error fetching tour for edit:", err);
    Swal.fire("Error", "Could not load tour details.", "error");
  }
}
