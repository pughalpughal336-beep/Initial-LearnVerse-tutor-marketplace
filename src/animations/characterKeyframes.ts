/* Character keyframes injected globally (in addition to tailwind.config animations) */
const style = document.createElement('style');
style.textContent = `
@keyframes lv-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
@keyframes lv-blink {
  0%, 92%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.05); }
}
@keyframes lv-bounce {
  0%, 100% { transform: translateY(0px) scale(1); }
  30% { transform: translateY(-24px) scale(1.03); }
  60% { transform: translateY(0px) scale(0.97); }
}
@keyframes lv-wave {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(18deg); }
  75% { transform: rotate(-12deg); }
}
@keyframes lv-talk {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(0.3); }
}
@keyframes lv-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
`;
document.head.appendChild(style);
