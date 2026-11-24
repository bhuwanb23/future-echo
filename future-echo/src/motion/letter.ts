export const letterReveal = {
  paper: {
    initial: { opacity: 0, y: 40, scale: 0.96, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
    transition: { duration: 1.4, ease: "easeOut" as const },
  },
  unfold: {
    initial: { clipPath: "inset(0 0 100% 0)" },
    animate: { clipPath: "inset(0 0 0% 0)" },
    transition: { duration: 1.8, delay: 0.4, ease: "easeInOut" as const },
  },
  title: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.0, delay: 1.6, ease: "easeOut" as const },
  },
  body: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 2.0, delay: 2.4, ease: "easeOut" as const },
  },
};