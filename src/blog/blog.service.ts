import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Blog, BlogDocument } from './blog.schema';

@Injectable()
export class BlogService {
  constructor(@InjectModel(Blog.name) private blogModel: Model<BlogDocument>) {}

  async create(title: string, description: string): Promise<Blog> {
    const newBlog = new this.blogModel({ title, description });
    return await newBlog.save();
  }

  async findAll(): Promise<Blog[]> {
    return await this.blogModel.find().exec();
  }

  async findOne(id: string): Promise<Blog | null> {
    return await this.blogModel.findById(id).exec();
  }

  async update(
    id: string,
    title: string,
    description: string,
  ): Promise<Blog | null> {
    return await this.blogModel
      .findByIdAndUpdate(id, { title, description }, { new: true })
      .exec();
  }

  async delete(id: string): Promise<Blog | null> {
    return await this.blogModel.findByIdAndDelete(id).exec();
  }
}
// Update a blog post
