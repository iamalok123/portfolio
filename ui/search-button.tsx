'use client'
import { Search } from 'lucide-react'
import { openSearch } from '@/lib/client'

export const SearchButton = () => <button type="button" className="btn btn-ink" onClick={openSearch}><Search size={16} aria-hidden="true" />Search the site</button>
