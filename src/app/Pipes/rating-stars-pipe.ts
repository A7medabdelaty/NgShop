import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ratingStars'
})
export class RatingStarsPipe implements PipeTransform {

  transform(rating: number): string {
    if(rating >= 0 && rating <=5){
      let halfStars = 0;
      if(rating % 1 !== 0) {halfStars++}
      let filledStar = "<i class='fa-solid fa-star'></i>";
      let halfStar = "<i class='fa-solid fa-star-half-stroke'></i>"
      let emptyStar = '<i class="fa-regular fa-star"></i>';

      return filledStar.repeat(Math.floor(rating)) + halfStar.repeat(halfStars) + emptyStar.repeat(5 - halfStars - Math.floor(rating))
    }
    return '';
  }

}
