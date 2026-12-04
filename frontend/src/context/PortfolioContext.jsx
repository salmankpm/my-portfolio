import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { resolveMediaUrl } from '../utils/mediaUrl';

const PortfolioContext = createContext(null);

function updateMetaTag(selector, attrName, attrValue, content) {
  if (!content) return;
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState({
    profile: null,
    projects: [],
    skills: [],
    experiences: [],
    education: [],
    services: [],
    settings: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPortfolio = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/portfolio');
      const data = res.data?.data || {};
      setPortfolio({
        profile: data.profile || null,
        projects: data.projects || [],
        skills: data.skills || [],
        experiences: data.experiences || [],
        education: data.education || [],
        services: data.services || [],
        settings: data.settings || null,
      });
    } catch (err) {
      setError(err.message || 'Unable to load portfolio data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  useEffect(() => {
    const s = portfolio.settings;
    if (!s) return;
    if (s.siteTitle) document.title = s.siteTitle;
    updateMetaTag('meta[name="description"]', 'name', 'description', s.metaDescription);
    updateMetaTag('meta[name="keywords"]', 'name', 'keywords', s.metaKeywords);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', s.ogTitle || s.siteTitle);
    updateMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      s.ogDescription || s.metaDescription
    );
    if (s.ogImageUrl) {
      updateMetaTag(
        'meta[property="og:image"]',
        'property',
        'og:image',
        resolveMediaUrl(s.ogImageUrl)
      );
    }
  }, [portfolio.settings]);

  return (
    <PortfolioContext.Provider
      value={{
        ...portfolio,
        loading,
        error,
        refreshPortfolio: fetchPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
