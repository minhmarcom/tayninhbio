const appTabs = [...document.querySelectorAll(".bottom-nav a[data-section]")];
const appSections = appTabs
  .map((tab) => document.getElementById(tab.dataset.section))
  .filter(Boolean);

const setActiveTab = (sectionId) => {
  appTabs.forEach((tab) => {
    const isActive = tab.dataset.section === sectionId;
    tab.classList.toggle("active", isActive);
    if (isActive) {
      tab.setAttribute("aria-current", "page");
    } else {
      tab.removeAttribute("aria-current");
    }
  });
};

appTabs.forEach((tab) => {
  tab.addEventListener("click", () => setActiveTab(tab.dataset.section));
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visibleSection) setActiveTab(visibleSection.target.id);
  },
  { rootMargin: "-18% 0px -62%", threshold: [0.01, 0.2, 0.5] },
);

appSections.forEach((section) => sectionObserver.observe(section));

const packageDetails = {
  post: {
    label: "Nhanh · Facebook",
    title: "Đăng bài giới thiệu",
    copy: "Phù hợp khi cần ra mắt thông tin, ưu đãi, sản phẩm mới hoặc chương trình khai trương.",
    features: ["01 bài đăng Facebook", "Caption tối ưu theo mục tiêu", "Gắn CTA liên hệ hoặc địa chỉ"],
  },
  combo: {
    label: "Đề xuất · Đa kênh",
    title: "Combo phủ kênh",
    copy: "Tạo nhiều điểm chạm trong hệ sinh thái truyền thông địa phương để tăng độ nhận biết.",
    features: ["Fanpage và group cộng đồng", "Lịch đăng theo khung giờ phù hợp", "Định hướng nội dung trước khi đăng"],
  },
  tiktok: {
    label: "Video · TikTok",
    title: "Review TikTok",
    copy: "Dành cho quán ăn, địa điểm check-in, trải nghiệm du lịch và sự kiện tại Tây Ninh.",
    features: ["Kịch bản video ngắn", "Đăng trên TikTok Khám Phá Tây Ninh", "Có thể phối hợp đăng lại Facebook"],
  },
};

const packageDialog = document.getElementById("package-dialog");
const dialogLabel = document.getElementById("package-dialog-label");
const dialogTitle = document.getElementById("package-dialog-title");
const dialogCopy = document.getElementById("package-dialog-copy");
const dialogFeatures = document.getElementById("package-dialog-features");

document.querySelectorAll(".package-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const details = packageDetails[trigger.dataset.package];
    if (!details || !packageDialog) return;

    dialogLabel.textContent = details.label;
    dialogTitle.textContent = details.title;
    dialogCopy.textContent = details.copy;
    dialogFeatures.replaceChildren(
      ...details.features.map((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        return item;
      }),
    );
    packageDialog.showModal();
  });
});

packageDialog?.addEventListener("click", (event) => {
  if (event.target === packageDialog) packageDialog.close();
});
