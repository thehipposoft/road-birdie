// Cualquier campo puede venir vacío ("") si todavía no se cargó en WordPress
export interface WordPressCamperTechnicalSpecs {
  chassis: string
  water: string
  energy: string
  insurance: string
  capacity: string
  bathing: string
  temperature: string
  sound: string
  security: string
}

export interface WordPressCamperInformation {
  kitchen: string
  battery: string
  pick_up: string
  sleep: string
  comfort: string
  kilometers: string
}

// "portada" es el id del media destacado en WordPress — puede venir como "" si no está cargado
export interface WordPressCamperAcf {
  portada: number | string
  technical_specs: WordPressCamperTechnicalSpecs
  information: WordPressCamperInformation
}

export interface WordPressCamperGalleryImage {
  id: number
  url: string
  thumb: string
  medium: string
  large: string
  alt: string
  width: number
  height: number
}

export interface WordPressCamper {
  slug: string
  title: {
    rendered: string
  }
  acf: WordPressCamperAcf
  gallery: WordPressCamperGalleryImage[]
}

export interface WordPressDestinationCharacteristics {
  distance: string
  duration: string
  best_season: string
  perfect_van: string
  starting_from: string
}

// "portada" es el id del media destacado en WordPress
export interface WordPressDestinationAcf {
  portada: number
  sub_title: string
  characteristics: WordPressDestinationCharacteristics
}

export interface WordPressDestination {
  id: number
  slug: string
  title: {
    rendered: string
  }
  acf: WordPressDestinationAcf
}

export interface WordPressMedia {
  source_url: string
}
