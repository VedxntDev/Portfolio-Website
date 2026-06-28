const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: -10,
    opacity: 0,
    duration: 1.5,
    ease: "power2.inOut",
  })
    .from(".boundingelem", {
      y: 100,
      opacity: 0,
      ease: "power2.inOut",
      duration: 1.5,
      delay: -1,
      stagger: 0.2,
    })
    .from("#herofooter", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: "power2.inOut",
    });
}

function circleChaptaKaro() {
  var xscale = 1;
  var yscale = 1;
  var xprev = 0;
  var yprev = 0;
  var timeout;

  window.addEventListener("mousemove", function (dets) {
    clearTimeout(timeout);

    xscale = gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev);
    yscale = gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev);

    xprev = dets.clientX;
    yprev = dets.clientY;

    gsap.to("#minicircle", {
      x: dets.clientX,
      y: dets.clientY,
      scaleX: xscale,
      scaleY: yscale,
      duration: 0.1,
    });

    timeout = setTimeout(function () {
      gsap.to("#minicircle", {
        scaleX: 1,
        scaleY: 1,
        duration: 0.1,
      });
    }, 100);
  });
}

circleChaptaKaro();
firstPageAnim();

// FIX: replaced bare Power3 with "power3" string — Power3 was undefined
document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: "power3",
      duration: 0.5,
    });
  });

  elem.addEventListener("mousemove", function (dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: "power3",
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });
  });
});