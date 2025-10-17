export function registerButtonEvent(buttonId, eventBus, eventName){
  const btn = document.getElementById(buttonId);
  if (!btn) return;
  btn.addEventListener('click', () => eventBus.emit(eventName));
}
