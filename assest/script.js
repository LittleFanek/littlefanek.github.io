const departmentDescriptions = {
    "行动部": "负责组织行动的规划与协调，行动方案须符合和平原则并完成必要沟通。",
    "后勤部": "负责物资、据点与成员协助等后勤事务，提升组织活动的稳定性与可持续性。",
    "科技部": "负责技术研究、工具维护与风险评估，推动安全、合规的技术实践。",
    "宣传部": "负责组织公告、文化记录与对外沟通，确保发布内容准确、尊重且经授权。"
};

document.querySelectorAll(".department-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".department-tab").forEach((item) => item.setAttribute("aria-selected", "false"));
        tab.setAttribute("aria-selected", "true");
        const detail = document.getElementById("department-detail");
        detail.classList.remove("department-change");
        detail.textContent = departmentDescriptions[tab.dataset.department];
        void detail.offsetWidth;
        detail.classList.add("department-change");
    });
});

const toast = document.getElementById("toast");
let toastTimer;
document.getElementById("copy-server").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText("2b2t.xin");
        toast.textContent = "服务器地址已复制";
    } catch {
        toast.textContent = "服务器地址：2b2t.xin";
    }
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
});

const canvas = document.getElementById("skin-canvas");
const officialSkin = "https://textures.minecraft.net/texture/dba65bf6cc33af58fcdb9f687036ffb4db2edbc42732db895c7caa6ff83286a2";
if (window.skinview3d && canvas) {
    const viewer = new skinview3d.SkinViewer({ canvas, width: 162, height: 220 });
    viewer.background = null;
    viewer.fov = 36;
    viewer.zoom = 0.82;
    viewer.controls.enableRotate = true;
    viewer.controls.enableZoom = false;
    viewer.animation = new skinview3d.WalkingAnimation();
    viewer.animation.speed = 0.55;
    const resizeViewer = () => {
        const compact = window.matchMedia("(max-width: 760px)").matches;
        viewer.setSize(compact ? 105 : 162, compact ? 145 : 220);
    };
    resizeViewer();
    window.addEventListener("resize", resizeViewer);
    viewer.loadSkin(officialSkin).catch(() => {
        canvas.style.display = "none";
        document.getElementById("skin-fallback").style.display = "grid";
    });
} else {
    canvas.style.display = "none";
    document.getElementById("skin-fallback").style.display = "grid";
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const motionTargets = document.querySelectorAll(
        ".ticker-inner, .content-section .section-head, .principle, .org-node, .rule, .join-inner"
    );
    motionTargets.forEach((element, index) => {
        element.classList.add("scroll-reveal");
        element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    });
    document.documentElement.classList.add("motion-ready");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
        motionTargets.forEach((element) => revealObserver.observe(element));
    } else {
        motionTargets.forEach((element) => element.classList.add("is-visible"));
    }
}const departmentDescriptions = {
    "行动部": "负责组织行动的规划与协调，行动方案须符合和平原则并完成必要沟通。",
    "后勤部": "负责物资、据点与成员协助等后勤事务，提升组织活动的稳定性与可持续性。",
    "科技部": "负责技术研究、工具维护与风险评估，推动安全、合规的技术实践。",
    "宣传部": "负责组织公告、文化记录与对外沟通，确保发布内容准确、尊重且经授权。"
};

document.querySelectorAll(".department-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".department-tab").forEach((item) => item.setAttribute("aria-selected", "false"));
        tab.setAttribute("aria-selected", "true");
        const detail = document.getElementById("department-detail");
        detail.classList.remove("department-change");
        detail.textContent = departmentDescriptions[tab.dataset.department];
        void detail.offsetWidth;
        detail.classList.add("department-change");
    });
});

const toast = document.getElementById("toast");
let toastTimer;
document.getElementById("copy-server").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText("2b2t.xin");
        toast.textContent = "服务器地址已复制";
    } catch {
        toast.textContent = "服务器地址：2b2t.xin";
    }
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
});

const canvas = document.getElementById("skin-canvas");
const officialSkin = "https://textures.minecraft.net/texture/dba65bf6cc33af58fcdb9f687036ffb4db2edbc42732db895c7caa6ff83286a2";
if (window.skinview3d && canvas) {
    const viewer = new skinview3d.SkinViewer({ canvas, width: 162, height: 220 });
    viewer.background = null;
    viewer.fov = 36;
    viewer.zoom = 0.82;
    viewer.controls.enableRotate = true;
    viewer.controls.enableZoom = false;
    viewer.animation = new skinview3d.WalkingAnimation();
    viewer.animation.speed = 0.55;
    const resizeViewer = () => {
        const compact = window.matchMedia("(max-width: 760px)").matches;
        viewer.setSize(compact ? 105 : 162, compact ? 145 : 220);
    };
    resizeViewer();
    window.addEventListener("resize", resizeViewer);
    viewer.loadSkin(officialSkin).catch(() => {
        canvas.style.display = "none";
        document.getElementById("skin-fallback").style.display = "grid";
    });
} else {
    canvas.style.display = "none";
    document.getElementById("skin-fallback").style.display = "grid";
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const motionTargets = document.querySelectorAll(
        ".ticker-inner, .content-section .section-head, .principle, .org-node, .rule, .join-inner"
    );
    motionTargets.forEach((element, index) => {
        element.classList.add("scroll-reveal");
        element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    });
    document.documentElement.classList.add("motion-ready");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
        motionTargets.forEach((element) => revealObserver.observe(element));
    } else {
        motionTargets.forEach((element) => element.classList.add("is-visible"));
    }
}