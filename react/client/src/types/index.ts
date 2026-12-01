// Types partagés des données du site (remplis à l'étape 3).

export type Lang = 'fr' | 'en'

export interface MenuItem {
  name: string
  price: string
}

export interface MenuSection {
  title: string
  count: number
  items: MenuItem[]
}

export interface Menu {
  id: 'resto' | 'lounge' | 'vins' | 'boissons'
  label: string
  kicker: string
  title: string
  intro: string
  cover: string
  pdf: string
  sections: MenuSection[]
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
}
