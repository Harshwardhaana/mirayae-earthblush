import heroStillLife from '../assets/hero-still-life.svg'
import serumBottle from '../assets/serum-bottle.svg'
import creamJar from '../assets/cream-jar.svg'
import bodyMist from '../assets/body-mist.svg'

export const productImages = {
  heroStillLife,
  serumBottle,
  creamJar,
  bodyMist,
}

export const getProductImage = (key) => productImages[key] || heroStillLife
