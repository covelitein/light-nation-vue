export default defineNuxtPlugin((nuxtApp) => {
  if (typeof window !== "undefined") {
    const initAOS = () => {
      if ((window as any).AOS) {
        (window as any).AOS.init({
          duration: 800,
          once: true,
          easing: "ease-out-cubic",
        });
      }
    };

    // Initialize after route loads
    nuxtApp.hook("page:finish", () => {
      setTimeout(() => {
        initAOS();
      }, 200);
    });

    // Run on first load
    initAOS();
  }
});
