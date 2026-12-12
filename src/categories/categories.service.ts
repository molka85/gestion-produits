import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CategoriesService {
  private categories = [
    { id: 1, name: 'Informatique' },
    { id: 2, name: 'Accessoires' },
  ];

  findAll() { return this.categories; }

  findOne(id: number) {
    const c = this.categories.find(x => x.id === id);
    if (!c) throw new NotFoundException('Catégorie introuvable');
    return c;
  }

  create(data: { name: string }) {
    const category = { id: this.categories.length + 1, name: data.name };
    this.categories.push(category);
    return category;
  }
}