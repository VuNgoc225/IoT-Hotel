export function getElementById(id: string): HTMLElement {
  return (document.getElementById(id) as HTMLElement) || undefined;
}
