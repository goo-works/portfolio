declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.glb?url' {
  const content: string;
  export default content;
}

declare module '*.gltf?url' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.svg' {
  const content: string;
  export default content;
}
