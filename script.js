// DOM이 로드되면 실행
document.addEventListener("DOMContentLoaded", function () {
  // 네비게이션 관련
  initNavigation();

  // 스크롤 애니메이션
  initScrollAnimations();

  // Contact 폼 처리
  initContactForm();

  // 부드러운 스크롤
  initSmoothScroll();
});

// 네비게이션 초기화
function initNavigation() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // 햄버거 메뉴 토글
  if (hamburger) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }

  // 메뉴 링크 클릭 시 메뉴 닫기
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // 스크롤 시 네비게이션 스타일 변경
  let lastScroll = 0;
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.15)";
    }

    lastScroll = currentScroll;
  });
}

// 스크롤 애니메이션 초기화
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // 프로젝트 카드 애니메이션
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
  });

  // Contact 섹션 애니메이션
  const contactWrapper = document.querySelector(".contact-wrapper");
  if (contactWrapper) {
    contactWrapper.style.opacity = "0";
    contactWrapper.style.transform = "translateY(30px)";
    observer.observe(contactWrapper);
  }
}

// Contact 폼 초기화
function initContactForm() {
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // 폼 데이터 가져오기
      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
      };

      // 유효성 검사
      if (validateForm(formData)) {
        // 실제 서버 전송은 여기에 구현
        // 예: fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

        // 임시로 성공 메시지 표시
        showFormMessage("메시지가 성공적으로 전송되었습니다!", "success");

        // 폼 초기화
        form.reset();

        // 3초 후 메시지 숨기기
        setTimeout(() => {
          hideFormMessage();
        }, 3000);
      } else {
        showFormMessage("모든 필드를 올바르게 입력해주세요.", "error");
      }
    });
  }

  // 입력 필드 애니메이션
  const formInputs = document.querySelectorAll(
    ".form-group input, .form-group textarea"
  );
  formInputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.style.transform = "scale(1.02)";
    });

    input.addEventListener("blur", function () {
      this.style.transform = "scale(1)";
    });
  });
}

// 폼 유효성 검사
function validateForm(data) {
  // 이메일 정규식
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.name || data.name.trim().length < 2) {
    return false;
  }

  if (!data.email || !emailRegex.test(data.email)) {
    return false;
  }

  if (!data.subject || data.subject.trim().length < 3) {
    return false;
  }

  if (!data.message || data.message.trim().length < 10) {
    return false;
  }

  return true;
}

// 폼 메시지 표시
function showFormMessage(message, type) {
  const formMessage = document.getElementById("formMessage");
  if (formMessage) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = "block";
  }
}

// 폼 메시지 숨기기
function hideFormMessage() {
  const formMessage = document.getElementById("formMessage");
  if (formMessage) {
    formMessage.style.display = "none";
    formMessage.className = "form-message";
  }
}

// 부드러운 스크롤
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // 빈 href나 단순 #는 무시
      if (href === "#" || href === "") return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// 프로젝트 카드 호버 효과 강화
document.addEventListener("DOMContentLoaded", function () {
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.3s ease";
    });
  });
});

// 페이지 로드 애니메이션
window.addEventListener("load", function () {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// 스크롤 진행률 표시 (선택적)
function initScrollProgress() {
  const progressBar = document.createElement("div");
  progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", function () {
    const windowHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + "%";
  });
}

// 스크롤 진행률 활성화
initScrollProgress();
