const EXTERNAL_IMAGES = {
  "家常菜": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=70",
  "火锅": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=70",
  "烧烤": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=70",
  "日料": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=70",
  "咖啡甜品": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=70",
  "面馆": "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=900&q=70",
  "夜宵": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70"
};

const SEED_RESTAURANTS = [
  {
    id: "r1",
    name: "山野小馆",
    cuisine: "家常菜",
    scenes: ["朋友聚餐", "家庭聚会"],
    address: "成都市武侯区玉林西路 18 号",
    pricePerPerson: 78,
    rating: 4.8,
    imageUrl: EXTERNAL_IMAGES["家常菜"],
    fallback: "assets/images/mountain-home.png",
    signatureDishes: ["番茄牛腩", "手工豆腐"],
    orderingTips: "周末建议 17:30 前到店，番茄牛腩很抢手",
    visitDate: "2026-07-20",
    reviewReason: "牛肉软烂入味，家常菜做得很有锅气",
    tasteDescription: "微辣偏川式，番茄汤底浓郁",
    environmentDescription: "木质桌椅，安静舒服",
    recommender: "阿May",
    revisit: true,
    span: 52
  },
  {
    id: "r2",
    name: "雾都老火锅",
    cuisine: "火锅",
    scenes: ["朋友聚餐", "夜宵"],
    address: "成都市锦江区镗钯街 9 号",
    pricePerPerson: 110,
    rating: 4.7,
    imageUrl: EXTERNAL_IMAGES["火锅"],
    fallback: "assets/images/hotpot.png",
    signatureDishes: ["牛油红锅", "嫩牛肉", "手打虾滑"],
    orderingTips: "锅底选微辣就很够味，虾滑建议涮 3 分钟",
    visitDate: "2026-06-28",
    reviewReason: "牛油味浓但不会齁，适合一群朋友慢慢涮",
    tasteDescription: "麻辣鲜香，越煮越入味",
    environmentDescription: "市井风装修，烟火气很足",
    recommender: "老周",
    revisit: true,
    span: 58
  },
  {
    id: "r3",
    name: "炭火研究所",
    cuisine: "烧烤",
    scenes: ["朋友聚餐", "夜宵"],
    address: "成都市成华区建设路 44 号",
    pricePerPerson: 95,
    rating: 4.5,
    imageUrl: EXTERNAL_IMAGES["烧烤"],
    fallback: "assets/images/charcoal-grill.png",
    signatureDishes: ["碳烤五花", "蒜香茄子", "烤鸡翅"],
    orderingTips: "五花肉趁热吃，茄子让店家多放蒜",
    visitDate: "2026-06-14",
    reviewReason: "炭火味明显，肉类调味不抢食材本身",
    tasteDescription: "外焦里嫩，孜然味偏重",
    environmentDescription: "半露天座位，晚风舒服",
    recommender: "小林",
    revisit: false,
    span: 48
  },
  {
    id: "r4",
    name: "三文鱼食堂",
    cuisine: "日料",
    scenes: ["一人食", "约会"],
    address: "成都市高新区天府三街 66 号",
    pricePerPerson: 140,
    rating: 4.9,
    imageUrl: EXTERNAL_IMAGES["日料"],
    fallback: "assets/images/sushi.png",
    signatureDishes: ["炙烤三文鱼", "海胆寿司", "茶碗蒸"],
    orderingTips: "午市套餐更划算，海胆建议提前电话问",
    visitDate: "2026-07-02",
    reviewReason: "鱼生新鲜，米饭温度和醋味都刚刚好",
    tasteDescription: "入口软糯，油脂感干净",
    environmentDescription: "吧台位安静，适合一个人吃",
    recommender: "自己",
    revisit: true,
    span: 56
  },
  {
    id: "r5",
    name: "手冲实验室",
    cuisine: "咖啡甜品",
    scenes: ["一人食", "下午茶"],
    address: "成都市青羊区奎星楼街 21 号",
    pricePerPerson: 52,
    rating: 4.6,
    imageUrl: EXTERNAL_IMAGES["咖啡甜品"],
    fallback: "assets/images/coffee.png",
    signatureDishes: ["耶加雪菲手冲", "巴斯克芝士", "可露丽"],
    orderingTips: "下午两点后人少，巴斯克配手冲刚好",
    visitDate: "2026-05-30",
    reviewReason: "豆单常换，老板会认真讲风味",
    tasteDescription: "果酸明亮，甜点不会过甜",
    environmentDescription: "浅木色空间，光线柔和",
    recommender: "阿May",
    revisit: true,
    span: 50
  },
  {
    id: "r6",
    name: "老街面馆",
    cuisine: "面馆",
    scenes: ["一人食", "工作日午餐"],
    address: "成都市金牛区抚琴街 3 号",
    pricePerPerson: 22,
    rating: 4.4,
    imageUrl: EXTERNAL_IMAGES["面馆"],
    fallback: "assets/images/noodle-house.png",
    signatureDishes: ["红烧牛肉面", "干拌杂酱面"],
    orderingTips: "杂酱面要拌开再吃，加个煎蛋更满足",
    visitDate: "2026-05-18",
    reviewReason: "面条筋道，汤底是小时候的味道",
    tasteDescription: "汤头咸鲜，辣度可以自己加",
    environmentDescription: "老店环境，胜在快和香",
    recommender: "老周",
    revisit: true,
    span: 46
  },
  {
    id: "r7",
    name: "松饼花园",
    cuisine: "咖啡甜品",
    scenes: ["下午茶", "亲子"],
    address: "成都市双流区麓湖东路 12 号",
    pricePerPerson: 68,
    rating: 4.7,
    imageUrl: EXTERNAL_IMAGES["咖啡甜品"],
    fallback: "assets/images/pancake-garden.png",
    signatureDishes: ["莓果松饼", "海盐奶油可颂"],
    orderingTips: "莓果松饼现做需要等 15 分钟",
    visitDate: "2026-04-25",
    reviewReason: "松饼外脆内软，配的莓果酱很新鲜",
    tasteDescription: "甜度克制，奶油轻盈",
    environmentDescription: "有户外花园位，带小朋友也方便",
    recommender: "小林",
    revisit: true,
    span: 54
  },
  {
    id: "r8",
    name: "阿伯大排档",
    cuisine: "夜宵",
    scenes: ["夜宵", "朋友聚餐"],
    address: "成都市郫都区犀浦夜市 7 号摊",
    pricePerPerson: 58,
    rating: 4.3,
    imageUrl: EXTERNAL_IMAGES["夜宵"],
    fallback: "assets/images/night-bbq.png",
    signatureDishes: ["炒河粉", "烤生蚝", "蒜蓉花甲"],
    orderingTips: "先点炒河粉垫肚子，生蚝晚一点更肥",
    visitDate: "2026-04-10",
    reviewReason: "锅气足，价格实在，适合收尾一餐",
    tasteDescription: "重油重香，很过瘾",
    environmentDescription: "夜市摊，热闹但需要等位",
    recommender: "自己",
    revisit: true,
    span: 60
  }
];

const STORAGE_KEY = "food-cards-data-v1";
const CATEGORY_FALLBACKS = {
  "火锅": "assets/images/hotpot.png",
  "烧烤": "assets/images/charcoal-grill.png",
  "日料": "assets/images/sushi.png",
  "咖啡甜品": "assets/images/coffee.png",
  "面馆": "assets/images/noodle-house.png",
  "家常菜": "assets/images/mountain-home.png",
  "夜宵": "assets/images/night-bbq.png"
};

const DETAIL_IMAGE_POOL = [
  "assets/images/mountain-home.png",
  "assets/images/hotpot.png",
  "assets/images/charcoal-grill.png",
  "assets/images/sushi.png",
  "assets/images/coffee.png",
  "assets/images/noodle-house.png",
  "assets/images/pancake-garden.png",
  "assets/images/night-bbq.png"
];

function detailBackgroundsFor(restaurant) {
  const start = [...restaurant.id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % DETAIL_IMAGE_POOL.length;
  return [
    restaurant.imageUrl || restaurant.fallback,
    DETAIL_IMAGE_POOL[(start + 1) % DETAIL_IMAGE_POOL.length],
    DETAIL_IMAGE_POOL[(start + 2) % DETAIL_IMAGE_POOL.length],
    DETAIL_IMAGE_POOL[(start + 3) % DETAIL_IMAGE_POOL.length]
  ];
}

function migrateRestaurant(restaurant) {
  const fallback = fallbackForCuisine(restaurant.cuisine);
  const external = EXTERNAL_IMAGES[restaurant.cuisine] || "";
  const image = String(restaurant.imageUrl || restaurant.image || "");
  return {
    ...restaurant,
    imageUrl: image.includes("assets/images/") && external ? external : (image || fallback),
    fallback,
    scenes: Array.isArray(restaurant.scenes) ? [...restaurant.scenes] : []
  };
}

function loadRestaurants() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed.map(migrateRestaurant);
    }
  } catch (error) {
    // 使用内置示例数据。
  }
  return SEED_RESTAURANTS.map((restaurant) => ({
    ...restaurant,
    scenes: [...restaurant.scenes]
  }));
}

function saveRestaurants() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurants));
}

let restaurants = loadRestaurants();
saveRestaurants();

const cardGrid = document.querySelector("#cardGrid");
const filterButton = document.querySelector("#filterButton");
const filterPanel = document.querySelector("#filterPanel");
const closeFilterButton = document.querySelector("#closeFilterButton");
const resetFilterButton = document.querySelector("#resetFilterButton");
const cuisineChips = document.querySelector("#cuisineChips");
const sceneChips = document.querySelector("#sceneChips");
const detailModal = document.querySelector("#detailModal");
const closeModalButton = document.querySelector("#closeModalButton");
const applyFilterButton = document.querySelector("#applyFilterButton");
const filterCount = document.querySelector("#filterCount");
const detailTabs = document.querySelector("#detailTabs");
const prevDetailButton = document.querySelector("#prevDetailButton");
const nextDetailButton = document.querySelector("#nextDetailButton");
const addButton = document.querySelector("#addButton");
const editRestaurantButton = document.querySelector("#editRestaurantButton");
const deleteRestaurantButton = document.querySelector("#deleteRestaurantButton");
const formModal = document.querySelector("#formModal");
const closeFormButton = document.querySelector("#closeFormButton");
const cancelFormButton = document.querySelector("#cancelFormButton");
const restaurantForm = document.querySelector("#restaurantForm");
const formTitle = document.querySelector("#formTitle");
const cuisineSelect = document.querySelector('select[name="cuisine"]');
const scenePicker = document.querySelector("#scenePicker");
const formError = document.querySelector("#formError");
const confirmModal = document.querySelector("#confirmModal");
const cancelDeleteButton = document.querySelector("#cancelDeleteButton");
const confirmDeleteButton = document.querySelector("#confirmDeleteButton");

let visibleRestaurants = restaurants;
let activeCuisines = new Set();
let activeScenes = new Set();
let currentModalId = null;
let pendingDeleteId = null;

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function renderCards(list = visibleRestaurants) {
  cardGrid.innerHTML = "";

  if (list.length === 0) {
    const empty = createElement("div", "empty-state");
    empty.innerHTML = `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="32" cy="34" r="22"></circle>
        <path d="M20 30h24M23 38h18M28 46h8"></path>
        <path d="M32 10v-4M45 15l-3 3M19 15l3 3"></path>
      </svg>
      <p>没有找到匹配的餐厅</p>
    `;
    const resetButton = createElement("button", "button button-secondary", "重置筛选");
    resetButton.type = "button";
    resetButton.addEventListener("click", resetFilters);
    empty.appendChild(resetButton);
    cardGrid.appendChild(empty);
    return;
  }

  list.forEach((restaurant) => {
    const card = createElement("article", "restaurant-card");
    card.dataset.id = restaurant.id;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `查看 ${restaurant.name} 详情`);

    const media = createElement("div", "card-img-wrap");
    const image = createElement("img", "card-img");
    image.src = restaurant.imageUrl;
    image.alt = `${restaurant.name} 招牌菜`;
    image.addEventListener("error", () => {
      if (image.src !== restaurant.fallback) {
        image.src = restaurant.fallback;
      }
    });
    media.appendChild(image);

    const body = createElement("div", "card-body");
    const title = createElement("h3", "card-name", restaurant.name);
    const tags = createElement("div", "card-tags");
    tags.appendChild(createElement("span", "tag tag-cuisine", restaurant.cuisine));
    restaurant.scenes.forEach((scene) => {
      tags.appendChild(createElement("span", "tag tag-scene", scene));
    });
    const address = createElement("p", "card-address", restaurant.address);
    const footer = createElement("div", "card-footer");
    const price = createElement("span", "card-price");
    price.innerHTML = `<span>人均</span> ¥${restaurant.pricePerPerson}`;
    const rating = createElement("span", "card-rating");
    rating.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
      ${restaurant.rating.toFixed(1)}
    `;
    footer.append(price, rating);

    body.append(title, tags, address, footer);
    card.append(media, body);

    card.addEventListener("click", () => openModal(restaurant.id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(restaurant.id);
      }
    });

    cardGrid.appendChild(card);
  });
}

function renderChips(container, values, selectedValues = new Set()) {
  container.innerHTML = "";
  values.forEach((value) => {
    const chip = createElement("button", "chip", value);
    chip.type = "button";
    const selected = selectedValues.has(value);
    if (selected) chip.classList.add("is-selected");
    chip.setAttribute("aria-pressed", String(selected));
    chip.addEventListener("click", () => {
      const isSelected = chip.classList.toggle("is-selected");
      chip.setAttribute("aria-pressed", String(isSelected));
    });
    container.appendChild(chip);
  });
}

function refreshFilterOptions() {
  const cuisines = [...new Set(restaurants.map((restaurant) => restaurant.cuisine))];
  const scenes = [...new Set(restaurants.flatMap((restaurant) => restaurant.scenes))];
  renderChips(cuisineChips, cuisines, activeCuisines);
  renderChips(sceneChips, scenes, activeScenes);
}

function renderCuisineSelect(selectedCuisine = "") {
  cuisineSelect.innerHTML = "";
  const cuisines = [...new Set(restaurants.map((restaurant) => restaurant.cuisine))];
  if (selectedCuisine && !cuisines.includes(selectedCuisine)) {
    cuisines.push(selectedCuisine);
  }
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "请选择菜系";
  placeholder.disabled = true;
  placeholder.selected = !selectedCuisine;
  cuisineSelect.appendChild(placeholder);

  cuisines.forEach((cuisine) => {
    const option = document.createElement("option");
    option.value = cuisine;
    option.textContent = cuisine;
    option.selected = cuisine === selectedCuisine;
    cuisineSelect.appendChild(option);
  });
}

function renderScenePicker(selectedScenes = new Set()) {
  scenePicker.innerHTML = "";
  const scenes = [...new Set(restaurants.flatMap((restaurant) => restaurant.scenes))];
  selectedScenes.forEach((scene) => {
    if (!scenes.includes(scene)) scenes.push(scene);
  });
  scenes.forEach((scene) => {
    const label = document.createElement("label");
    label.className = "option-check";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "scene";
    checkbox.value = scene;
    checkbox.checked = selectedScenes.has(scene);
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(scene));
    scenePicker.appendChild(label);
  });
}

function openFilterPanel() {
  filterPanel.hidden = false;
  filterPanel.classList.add("is-open");
  filterButton.setAttribute("aria-expanded", "true");
}

function closeFilterPanel() {
  filterPanel.classList.remove("is-open");
  filterPanel.hidden = true;
  filterButton.setAttribute("aria-expanded", "false");
}

function updateFilterBadge() {
  const total = activeCuisines.size + activeScenes.size;
  filterCount.hidden = total === 0;
  filterCount.textContent = String(total);
}

function getFilteredRestaurants() {
  return restaurants.filter((restaurant) => {
    const cuisineMatches = activeCuisines.size === 0 || activeCuisines.has(restaurant.cuisine);
    const sceneMatches = activeScenes.size === 0 || restaurant.scenes.some((scene) => activeScenes.has(scene));
    return cuisineMatches && sceneMatches;
  });
}

function applyFilters() {
  activeCuisines = new Set(
    [...cuisineChips.querySelectorAll(".chip.is-selected")].map((chip) => chip.textContent)
  );
  activeScenes = new Set(
    [...sceneChips.querySelectorAll(".chip.is-selected")].map((chip) => chip.textContent)
  );

  visibleRestaurants = getFilteredRestaurants();
  renderCards(visibleRestaurants);
  updateFilterBadge();
  closeFilterPanel();
}

function resetFilters() {
  document.querySelectorAll(".chip.is-selected").forEach((chip) => {
    chip.classList.remove("is-selected");
    chip.setAttribute("aria-pressed", "false");
  });
  activeCuisines.clear();
  activeScenes.clear();
  visibleRestaurants = restaurants;
  renderCards(visibleRestaurants);
  updateFilterBadge();
  closeFilterPanel();
}

function openModal(id) {
  const restaurant = restaurants.find((item) => item.id === id);
  if (!restaurant) return;
  currentModalId = id;

  const backgrounds = detailBackgroundsFor(restaurant);
  const detailCards = document.querySelectorAll(".detail-card");
  detailCards.forEach((card, index) => {
    card.style.setProperty("--card-bg", `url("${backgrounds[index % backgrounds.length]}")`);
  });

  const modalTags = document.querySelector("#modalTags");
  modalTags.innerHTML = "";
  modalTags.appendChild(createElement("span", "tag", restaurant.cuisine));
  restaurant.scenes.forEach((scene) => {
    modalTags.appendChild(createElement("span", "tag", scene));
  });

  document.querySelector("#modalTitle").textContent = restaurant.name;
  document.querySelector("#modalRating").textContent = `★ ${restaurant.rating.toFixed(1)}`;
  document.querySelector("#modalPrice").textContent = `人均 ¥${restaurant.pricePerPerson}`;
  document.querySelector("#detailName").textContent = restaurant.name;
  document.querySelector("#detailCuisine").textContent = restaurant.cuisine;
  document.querySelector("#detailAddress").textContent = restaurant.address;
  document.querySelector("#detailPrice").textContent = `¥${restaurant.pricePerPerson}`;
  document.querySelector("#detailDishes").textContent = restaurant.signatureDishes.join("、");
  document.querySelector("#detailTips").textContent = restaurant.orderingTips;
  document.querySelector("#detailRating").textContent = `${restaurant.rating.toFixed(1)} / 5.0`;
  document.querySelector("#detailDate").textContent = restaurant.visitDate;
  document.querySelector("#detailReason").textContent = restaurant.reviewReason;
  document.querySelector("#detailTaste").textContent = restaurant.tasteDescription;
  document.querySelector("#detailEnv").textContent = restaurant.environmentDescription;
  document.querySelector("#detailRecommender").textContent = restaurant.recommender;
  document.querySelector("#detailScenes").textContent = restaurant.scenes.join("、");
  document.querySelector("#detailRevisit").textContent = restaurant.revisit ? "是" : "否";

  detailModal.hidden = false;
  detailModal.classList.add("is-visible");
  document.body.classList.add("modal-open");
  closeModalButton.focus();
}

function closeModal() {
  detailModal.classList.remove("is-visible");
  detailModal.hidden = true;
  document.body.classList.remove("modal-open");
}

function splitList(value) {
  return String(value || "")
    .split(/[、,，\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function fallbackForCuisine(cuisine) {
  return CATEGORY_FALLBACKS[cuisine] || "assets/images/mountain-home.png";
}

function openForm(restaurant = null) {
  closeModal();
  restaurantForm.reset();
  formTitle.textContent = restaurant ? "编辑探店" : "新增探店";

  if (restaurant) {
    restaurantForm.elements.id.value = restaurant.id;
    restaurantForm.elements.name.value = restaurant.name;
    renderCuisineSelect(restaurant.cuisine);
    renderScenePicker(new Set(restaurant.scenes));
    restaurantForm.elements.address.value = restaurant.address;
    restaurantForm.elements.pricePerPerson.value = restaurant.pricePerPerson;
    restaurantForm.elements.rating.value = restaurant.rating;
    restaurantForm.elements.imageUrl.value = restaurant.imageUrl;
    restaurantForm.elements.signatureDishes.value = restaurant.signatureDishes.join("、");
    restaurantForm.elements.orderingTips.value = restaurant.orderingTips || "";
    restaurantForm.elements.visitDate.value = restaurant.visitDate;
    restaurantForm.elements.reviewReason.value = restaurant.reviewReason;
    restaurantForm.elements.tasteDescription.value = restaurant.tasteDescription || "";
    restaurantForm.elements.environmentDescription.value = restaurant.environmentDescription || "";
    restaurantForm.elements.recommender.value = restaurant.recommender;
    restaurantForm.elements.revisit.value = String(restaurant.revisit);
  } else {
    renderCuisineSelect();
    renderScenePicker();
    restaurantForm.elements.visitDate.value = new Date().toISOString().slice(0, 10);
    restaurantForm.elements.revisit.value = "true";
  }
  formError.hidden = true;

  formModal.hidden = false;
  formModal.classList.add("is-visible");
  document.body.classList.add("modal-open");
  closeFormButton.focus();
}

function closeForm() {
  formModal.classList.remove("is-visible");
  formModal.hidden = true;
  document.body.classList.remove("modal-open");
}

function readRestaurantFromForm() {
  const data = new FormData(restaurantForm);
  const existingId = String(data.get("id") || "");
  const existing = restaurants.find((restaurant) => restaurant.id === existingId) || null;
  const cuisine = String(data.get("cuisine") || "").trim();
  const reviewReason = String(data.get("reviewReason") || "").trim();

  return {
    id: existingId || `r-${Date.now().toString(36)}`,
    name: String(data.get("name") || "").trim(),
    cuisine,
    scenes: [...restaurantForm.querySelectorAll('input[name="scene"]:checked')].map((input) => input.value),
    address: String(data.get("address") || "").trim(),
    pricePerPerson: Number(data.get("pricePerPerson")) || 0,
    rating: Math.min(5, Math.max(0, Number(data.get("rating")) || 0)),
    imageUrl: String(data.get("imageUrl") || "").trim() || fallbackForCuisine(cuisine),
    fallback: fallbackForCuisine(cuisine),
    signatureDishes: splitList(data.get("signatureDishes")),
    orderingTips: String(data.get("orderingTips") || "").trim(),
    visitDate: String(data.get("visitDate") || ""),
    reviewReason,
    tasteDescription: String(data.get("tasteDescription") || "").trim(),
    environmentDescription: String(data.get("environmentDescription") || "").trim(),
    recommender: String(data.get("recommender") || "").trim(),
    revisit: String(data.get("revisit")) === "true",
    span: existing ? existing.span : 48 + Math.min(12, Math.floor(reviewReason.length / 8)),
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

function handleFormSubmit(event) {
  event.preventDefault();
  if (!restaurantForm.reportValidity()) return;

  const selectedScenes = [...restaurantForm.querySelectorAll('input[name="scene"]:checked')].map((input) => input.value);
  if (selectedScenes.length === 0) {
    formError.hidden = false;
    return;
  }
  formError.hidden = true;

  const restaurant = readRestaurantFromForm();
  const existing = restaurants.find((item) => item.id === restaurant.id);

  if (existing) {
    restaurants = restaurants.map((item) => (item.id === restaurant.id ? restaurant : item));
  } else {
    restaurants.push(restaurant);
  }

  saveRestaurants();
  refreshFilterOptions();
  renderCuisineSelect();
  renderScenePicker();
  visibleRestaurants = getFilteredRestaurants();
  renderCards(visibleRestaurants);

  const savedId = restaurant.id;
  closeForm();
  const savedCard = cardGrid.querySelector(`[data-id="${savedId}"]`);
  if (savedCard) savedCard.focus();
}

function openConfirmDelete() {
  if (!currentModalId) return;
  pendingDeleteId = currentModalId;
  confirmModal.hidden = false;
  confirmModal.classList.add("is-visible");
  confirmDeleteButton.focus();
}

function closeConfirmDelete() {
  confirmModal.classList.remove("is-visible");
  confirmModal.hidden = true;
  pendingDeleteId = null;
}

function handleConfirmDelete() {
  if (!pendingDeleteId) return;
  restaurants = restaurants.filter((restaurant) => restaurant.id !== pendingDeleteId);
  saveRestaurants();
  refreshFilterOptions();
  renderCuisineSelect();
  renderScenePicker();
  visibleRestaurants = getFilteredRestaurants();
  renderCards(visibleRestaurants);
  closeModal();
  closeConfirmDelete();
}

const TAB_CONFIG = [
  {
    id: "basic",
    label: "基础信息",
    icon: '<path d="M3 9l1.5-5h15L21 9"></path><path d="M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9z"></path><path d="M9 21v-6h6v6"></path>'
  },
  {
    id: "dish",
    label: "点单信息",
    icon: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3z"></path><path d="M21 15v7"></path>'
  },
  {
    id: "review",
    label: "体验评价",
    icon: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>'
  },
  {
    id: "people",
    label: "互动信息",
    icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'
  }
];

let activeTab = "basic";

function renderDetailTabs() {
  detailTabs.innerHTML = "";
  TAB_CONFIG.forEach((tab, index) => {
    const button = document.createElement("button");
    button.className = "detail-tab";
    button.type = "button";
    button.dataset.tab = tab.id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", "false");
    button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${tab.icon}</svg><span>${tab.label}</span>`;
    button.addEventListener("click", () => setActiveTab(tab.id));
    detailTabs.appendChild(button);
  });
  setActiveTab("basic");
}

function setActiveTab(tabId, focus = false) {
  activeTab = tabId;
  const tabButtons = [...detailTabs.querySelectorAll(".detail-tab")];
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === tabId;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });

  document.querySelectorAll(".detail-card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.tab === tabId);
  });

  if (focus) {
    const activeButton = tabButtons.find((button) => button.dataset.tab === tabId);
    if (activeButton) activeButton.focus();
  }
}

function moveDetailTab(delta) {
  const ids = TAB_CONFIG.map((tab) => tab.id);
  const currentIndex = ids.indexOf(activeTab);
  const nextIndex = (currentIndex + delta + ids.length) % ids.length;
  setActiveTab(ids[nextIndex], true);
}

filterButton.addEventListener("click", () => {
  if (filterPanel.hidden) {
    openFilterPanel();
  } else {
    closeFilterPanel();
  }
});

closeFilterButton.addEventListener("click", closeFilterPanel);

resetFilterButton.addEventListener("click", resetFilters);

applyFilterButton.addEventListener("click", applyFilters);

closeModalButton.addEventListener("click", closeModal);

addButton.addEventListener("click", () => openForm());

editRestaurantButton.addEventListener("click", () => {
  const restaurant = restaurants.find((item) => item.id === currentModalId);
  if (restaurant) openForm(restaurant);
});

deleteRestaurantButton.addEventListener("click", openConfirmDelete);

closeFormButton.addEventListener("click", closeForm);
cancelFormButton.addEventListener("click", closeForm);
restaurantForm.addEventListener("submit", handleFormSubmit);
scenePicker.addEventListener("change", () => {
  formError.hidden = true;
});

formModal.addEventListener("click", (event) => {
  if (event.target === formModal) closeForm();
});

cancelDeleteButton.addEventListener("click", closeConfirmDelete);
confirmDeleteButton.addEventListener("click", handleConfirmDelete);

confirmModal.addEventListener("click", (event) => {
  if (event.target === confirmModal) closeConfirmDelete();
});

prevDetailButton.addEventListener("click", () => moveDetailTab(-1));
nextDetailButton.addEventListener("click", () => moveDetailTab(1));

detailModal.addEventListener("click", (event) => {
  if (event.target === detailModal) closeModal();
});

document.addEventListener("click", (event) => {
  if (filterPanel.hidden) return;
  const clickedInsidePanel = filterPanel.contains(event.target);
  const clickedButton = filterButton.contains(event.target);
  if (!clickedInsidePanel && !clickedButton) closeFilterPanel();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!confirmModal.hidden) closeConfirmDelete();
    else if (!formModal.hidden) closeForm();
    else if (!detailModal.hidden) closeModal();
    else if (!filterPanel.hidden) closeFilterPanel();
  }
});

refreshFilterOptions();
renderCuisineSelect();
renderScenePicker();
renderDetailTabs();
renderCards();
