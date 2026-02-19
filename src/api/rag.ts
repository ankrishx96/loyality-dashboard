/**
 * RAG Document Management API Client
 */

import _httpService from '../service/http';
import { useRuntimeConfig } from '@/lib/runtime-config';

// Get Pulse AI Base URL - Centralized config
function getPulseAIBaseUrl(): string {
  const config = useRuntimeConfig();
  return config.public.pulseAssistUrl;
}

export interface RAGDocument {
  id: string;
  title: string;
  nl_query: string;
  sql: string;
  tags: string[];
  category: string | null;
  created_at: string;
  updated_at: string;
}

export interface RAGDocumentCreate {
  id: string;
  title: string;
  nl_query: string;
  sql: string;
  tags: string[];
  category?: string;
}

export interface RAGDocumentUpdate {
  title?: string;
  nl_query?: string;
  sql?: string;
  tags?: string[];
  category?: string;
}

export interface RAGDocumentListResponse {
  total: number;
  page: number;
  page_size: number;
  documents: RAGDocument[];
}

export interface RAGListParams {
  page?: number;
  page_size?: number;
  search?: string;
  category?: string;
  tags?: string;
}

/**
 * List RAG documents with pagination and filters
 */
export async function listRAGDocuments(params: RAGListParams = {}): Promise<RAGDocumentListResponse> {
  const queryParams = new URLSearchParams();
  
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.page_size) queryParams.append('page_size', params.page_size.toString());
  if (params.search) queryParams.append('search', params.search);
  if (params.category) queryParams.append('category', params.category);
  if (params.tags) queryParams.append('tags', params.tags);
  
  const response = await _httpService.get<RAGDocumentListResponse>(
    `${getPulseAIBaseUrl()}/api/rag/documents?${queryParams.toString()}`
  );
  
  return response.data;
}

/**
 * Get a specific RAG document by ID
 */
export async function getRAGDocument(id: string): Promise<RAGDocument> {
  const response = await _httpService.get<RAGDocument>(`${getPulseAIBaseUrl()}/api/rag/documents/${id}`);
  return response.data;
}

/**
 * Create a new RAG document
 */
export async function createRAGDocument(document: RAGDocumentCreate): Promise<RAGDocument> {
  const response = await _httpService.post<RAGDocument>(`${getPulseAIBaseUrl()}/api/rag/documents`, document);
  return response.data;
}

/**
 * Update an existing RAG document
 */
export async function updateRAGDocument(id: string, document: RAGDocumentUpdate): Promise<RAGDocument> {
  const response = await _httpService.put<RAGDocument>(`${getPulseAIBaseUrl()}/api/rag/documents/${id}`, document);
  return response.data;
}

/**
 * Delete a RAG document
 */
export async function deleteRAGDocument(id: string): Promise<void> {
  await _httpService.delete(`${getPulseAIBaseUrl()}/api/rag/documents/${id}`);
}

/**
 * Get all unique categories
 */
export async function getCategories(): Promise<string[]> {
  const response = await _httpService.get<{ categories: string[] }>(`${getPulseAIBaseUrl()}/api/rag/categories`);
  return response.data.categories;
}

/**
 * Get all unique tags
 */
export async function getAllTags(): Promise<string[]> {
  const response = await _httpService.get<{ tags: string[] }>(`${getPulseAIBaseUrl()}/api/rag/tags`);
  return response.data.tags;
}
