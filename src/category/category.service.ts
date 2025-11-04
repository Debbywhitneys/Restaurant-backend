import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const entity = this.categoryRepository.create(createCategoryDto as any);
    return await this.categoryRepository.save(entity);
  }

  async findAll() {
    return await this.categoryRepository.find();
  }

  async findOne(id: number) {
    const category = await this.categoryRepository.findOne({
      where: { category_id: id },
    });
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const preload = await this.categoryRepository.preload({
      category_id: id,
      ...(updateCategoryDto as any),
    });
    if (!preload) throw new NotFoundException('Category not found');
    return await this.categoryRepository.save(preload);
  }

  async remove(id: number) {
    const category = await this.categoryRepository.findOne({
      where: { category_id: id },
    });
    if (!category) throw new NotFoundException('Category not found');
    await this.categoryRepository.remove(category);
    return { deleted: true };
  }
}
