// Types des données du site (src/datas). Les textes sont en français ; ils passent par t() pour l'anglais.

export type Lang = 'fr' | 'en'

export interface MenuItem {
  name: string
  /** Prix sans la devise (« 12 000 », « dès 15 000 ») ; vide = prix auprès de l'équipe. */
  price: string
}

export interface MenuSection {
  title: string
  /** Nombre total de références dans le PDF (les `items` n'en montrent qu'une partie). */
  total: number
  unit: 'plat' | 'réf.'
  items: MenuItem[]
  /** Texte affiché à la place de « + N autres dans le menu complet ». */
  moreText?: string
}

export type MenuId = 'resto' | 'lounge' | 'vins' | 'boissons'

export interface Menu {
  id: MenuId
  label: string
  kicker: string
  title: string
  intro: string
  cover: string
  /** Lien du menu complet : PDF hébergé (/menus/…) ou Google Drive. */
  pdf: string
  sections: MenuSection[]
}

/** Plat ou vin mis en avant sur l'accueil (avec description). */
export interface Highlight {
  name: string
  description: string
  price: string
  /** Prix au verre (vins). */
  glass?: string
}

export interface Product {
  name: string
  price: string
  image: string
}

export interface LoungeEvent {
  title: string
  when: string
  description: string
  image: string
  alt: string
}

export interface Photo {
  src: string
  alt: string
}

/** Produit de la carte complète (commande en ligne). price null = prix à confirmer. */
export interface OrderItem {
  id: string
  name: string
  price: number | null
  /** Prix au verre (vins, spiritueux) */
  glass?: number
}

export interface OrderCategory {
  title: string
  items: OrderItem[]
}

export interface OrderMenu {
  id: 'resto' | 'vins' | 'boissons'
  label: string
  categories: OrderCategory[]
}
