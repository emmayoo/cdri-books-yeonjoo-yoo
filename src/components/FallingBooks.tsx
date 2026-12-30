import styles from './FallingBooks.module.css'
import { ILLUSTRATED_COVERS } from './illustratedCovers'

const { sunset, harbor, moon, lighthouse, whale } = ILLUSTRATED_COVERS
const COVERS = [sunset, harbor, moon, lighthouse, whale]

export function FallingBooks() {
  return (
    <div aria-hidden="true" className={styles.shelf}>
      {COVERS.map(({ url }) => (
        <img key={url} src={url} alt="" className={styles.book} />
      ))}
    </div>
  )
}
