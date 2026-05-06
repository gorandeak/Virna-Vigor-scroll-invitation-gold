
/*let weddingSwiper = null;

function triggerProgramAnimation(swiper) {
  const activeSlide = swiper.slides[swiper.activeIndex];
  const programSlide = document.querySelector(".slide-program");

  if (!programSlide) return;

  if (activeSlide === programSlide) {
    programSlide.classList.remove("program-animate");
    void programSlide.offsetHeight;
    programSlide.classList.add("program-animate");
  } else {
    programSlide.classList.remove("program-animate");
  }
}

function initWeddingSwiper() {
  return new Swiper(".myWeddingSwiper", {
    direction: "vertical",
    effect: "fade",
    speed: 800,
    mousewheel: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true
    },
    fadeEffect: { crossFade: true },

    on: {
      init(swiper) {
        triggerProgramAnimation(swiper);
      },
      slideChange(swiper) {
        setTimeout(() => triggerProgramAnimation(swiper), 300);
      }
    }

  });
}

function bindHeroScroll(swiper) {
  $(document).on("click", ".hero-hint", function () {
    swiper.slideNext();
  });
}

function bindRsvpForm() {
  $(document).on("submit", "#rsvpForm", function (e) {
    e.preventDefault();
    submitRsvp();
  });
}

function submitRsvp() { }

function onDocumentReady() {
  weddingSwiper = initWeddingSwiper();
  bindHeroScroll(weddingSwiper);
  bindRsvpForm();
}

$(document).ready(onDocumentReady);*/

/* assets/js/main.js
   Full replacement — Program + RSVP stagger animations on slide enter
*/

let weddingSwiper = null;

// ---------- helpers: restart a CSS transition block ----------
function restartClass(el, className) {
  if (!el) return;
  el.classList.remove(className);
  // force reflow to restart transitions
  void el.offsetHeight;
  el.classList.add(className);
}

function clearClass(el, className) {
  if (!el) return;
  el.classList.remove(className);
}

// ---------- slide animations ----------
function triggerSlideAnimations(swiper) {
  const activeSlide = swiper.slides[swiper.activeIndex];

  const programSlide = document.querySelector(".slide-program");
  const rsvpSlide = document.querySelector(".slide-rsvp");

  // PROGRAM: restart on enter
  if (programSlide) {
    if (activeSlide === programSlide) restartClass(programSlide, "program-animate");
    else clearClass(programSlide, "program-animate");
  }

  // RSVP: restart on enter
  if (rsvpSlide) {
    if (activeSlide === rsvpSlide) restartClass(rsvpSlide, "rsvp-animate");
    else clearClass(rsvpSlide, "rsvp-animate");
  }
}

// ---------- swiper ----------
function initWeddingSwiper() {
  return new Swiper(".myWeddingSwiper", {
    direction: "vertical",
    effect: "fade",
    speed: 800,
    mousewheel: {
      forceToAxis: true,
      releaseOnEdges: false
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true
    },
    fadeEffect: { crossFade: true },

    on: {
      init(swiper) {
        // run once on start
        triggerSlideAnimations(swiper);
      },
      slideChange(swiper) {
        // slight delay so fade feels settled
        setTimeout(() => triggerSlideAnimations(swiper), 250);
      }
    }
  });
}

// ---------- optional: click hint on hero to go next ----------
function bindHeroScroll(swiper) {
  $(document).on("click", ".hero-hint", function (e) {
    e.preventDefault();
    swiper.slideNext();
  });
}

// ---------- RSVP form ----------
function bindRsvpForm() {
  $(document).on("submit", "#rsvpForm", function (e) {
    e.preventDefault();
    submitRsvp();
  });
}

// TODO: implement your submit logic here
function submitRsvp() {
  // Example:
  // const payload = {
  //   name: $("#TbxName").val().trim(),
  //   phone: $("#TbxPhone").val().trim(),
  //   djeca: $("#DropDownListDjeca").val(),
  //   pratnja: $("#DropDownListPratnja").val(),
  //   pratnjaImena: $("#TextPratnja").val().trim(),
  // };
  // console.log(payload);
}

// ---------- init ----------
function onDocumentReady() {
  weddingSwiper = initWeddingSwiper();
  bindHeroScroll(weddingSwiper);
  bindRsvpForm();
}

$(document).ready(onDocumentReady);
