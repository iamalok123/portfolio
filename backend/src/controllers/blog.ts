import type { Request, Response, NextFunction } from 'express'
import { Blog } from '../models/Blog.js'
import { ensureDBConnected } from '../config/db.js'

// Posts kept in the database but not published. Remove a slug to publish it again.
const UNPUBLISHED = ['ai-cant-save-bad-engineering']

/** Lets visitors search for any text without it being read as a pattern. */
const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// ─── GET /api/blogs ───────────────────────────────────────────────────────────
export async function getBlogs(req: Request, res: Response, next: NextFunction): Promise<void> {
  if (!(await ensureDBConnected())) {
    res.status(503).json({ success: false, message: 'Database unavailable', data: [] })
    return
  }

  try {
    const text = (value: unknown) => (typeof value === 'string' ? value.slice(0, 100) : undefined)
    const tag = text(req.query.tag)
    const q = text(req.query.q)
    const sort = text(req.query.sort)

    const filter: Record<string, unknown> = { slug: { $nin: UNPUBLISHED } }
    if (tag) filter['tags'] = { $in: [tag] }
    if (q) {
      const pattern = new RegExp(escapeRegex(q), 'i')
      filter['$or'] = [
        { title: { $regex: pattern } },
        { tags: { $in: [pattern] } },
      ]
    }

    let sortOption: Record<string, 1 | -1> = { publishedAt: -1 }
    if (sort === 'oldest') sortOption = { publishedAt: 1 }
    if (sort === 'readTime') sortOption = { readTime: 1 }

    const blogs = await Blog.find(filter).sort(sortOption).lean()
    res.json({ success: true, data: blogs })
  } catch (err) {
    next(err)
  }
}

// ─── GET /api/blogs/:slug ─────────────────────────────────────────────────────
export async function getBlog(req: Request, res: Response, next: NextFunction): Promise<void> {
  if (!(await ensureDBConnected())) {
    res.status(503).json({ success: false, message: 'Database unavailable' })
    return
  }

  try {
    const { slug } = req.params
    const blog = UNPUBLISHED.includes(String(slug)) ? null : await Blog.findOne({ slug }).lean()

    if (!blog) {
      res.status(404).json({ success: false, message: 'Blog post not found' })
      return
    }

    res.json({ success: true, data: blog })
  } catch (err) {
    next(err)
  }
}

// ─── POST /api/blogs/:slug/view ───────────────────────────────────────────────
export async function incrementViewCount(req: Request, res: Response, next: NextFunction): Promise<void> {
  if (!(await ensureDBConnected())) {
    res.status(503).json({ success: false, message: 'Database unavailable' })
    return
  }

  try {
    const { slug } = req.params
    
    // Find and update atomically, returning the updated document
    const updatedBlog = await Blog.findOneAndUpdate(
      { slug },
      { $inc: { views: 1 } },
      { new: true, runValidators: true }
    ).lean()

    if (!updatedBlog) {
      res.status(404).json({ success: false, message: 'Blog post not found' })
      return
    }

    res.json({ success: true, data: updatedBlog.views })
  } catch (err) {
    next(err)
  }
}
