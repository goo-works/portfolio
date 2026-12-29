import styles from '@/components/VisibleItem/VisibleItem.module.css'

type VisibleItemProps = {
  children: React.ReactNode;
  isVisible: boolean;
  speed?: number;
  category: "text" | "object";
  color: "white" | "beige";
}

export function VisibleItem({ children, isVisible, speed, category, color} : VisibleItemProps) {

  if(category === "text") {
    return (
     <div className={styles.visibleText} data-visible={isVisible} data-speed={speed} data-color={color}>
        <div className={styles.content}>{children}</div>
      </div>
    )
  } else if (category === "object") {

    return (
      <div className={styles.visibleObject} data-visible={isVisible} data-speed={speed}>
        {children}
      </div>
    )

  } else {
    return children
  }

}