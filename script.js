
function locomotiveAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  const main = document.querySelector("#main");
  const locoScroll = new LocomotiveScroll({
    el: main,
    smooth: true,
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: main.style.transform ? "transform" : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  window.addEventListener("load", () => ScrollTrigger.refresh());
  ScrollTrigger.refresh();

  return locoScroll;
}

const locoScroll = locomotiveAnimation();

function logosvganimation(scrollInstance) {
  const nav = document.querySelector("#nav");
  if (!nav) return;

  const updateNavLogo = (scrollY) => {
    nav.classList.toggle("scrolled", scrollY > 100);
  };

  if (scrollInstance) {
    scrollInstance.on("scroll", (args) => {
      updateNavLogo(args.scroll.y);
    });
  }

  window.addEventListener("scroll", () => {
    updateNavLogo(window.scrollY);
  });
}
logosvganimation(locoScroll);

function videoconanimation() {
  const videocon = document.querySelector("#video-container");
  const playbtn = document.querySelector("#play");

  videocon.addEventListener("mouseenter", function () {
    gsap.to(playbtn, { scale: 1, opacity: 1 });
  });

  videocon.addEventListener("mouseleave", function () {
    gsap.to(playbtn, { scale: 0, opacity: 0 });
  });

  videocon.addEventListener("mousemove", function (e) {
    gsap.to(playbtn, {
      left: e.clientX,
      top: e.clientY,
    });
  });
}
videoconanimation();

function page1h1animation() {
  gsap.from("#page1 h1", {
    y: 100,
    opacity: 0,
    delay: 0.5,
    duration: 0.9,
    stagger: 0.3,
  });
  gsap.from("#page1 #video-container", {
    scale: 0.9,
    opacity: 0,
    delay: 1.3,
    duration: 0.3,
  });
}
page1h1animation();

function page3curosoranimation() {
  document.addEventListener("mousemove", function (dets) {
    gsap.to("#cursor", {
      left: dets.clientX,
      top: dets.clientY,
    });
  });
  const a = document.querySelectorAll(".child");

  a.forEach(function (el) {
    el.addEventListener("mouseenter", function () {
      gsap.to("#cursor", {
        transform: 'translate(-50%, -50%) scale(1)'
      });
    });
  });

  a.forEach(function (el) {
    el.addEventListener("mouseleave", function () {
      gsap.to("#cursor", {
        transform: 'translate(-50%, -50%) scale(0)'
      })
    })
  })
}
page3curosoranimation();
