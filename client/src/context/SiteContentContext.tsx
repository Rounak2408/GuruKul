import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/schoolIdentity';
import { api } from '../services/api';
import type { EventItem, NoticeItem, SiteContent } from '../types';

interface SiteContentContextValue {
  content: SiteContent;
  notices: NoticeItem[];
  events: EventItem[];
  loading: boolean;
  apiConnected: boolean;
  refresh: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  notices: [],
  events: [],
  loading: true,
  apiConnected: false,
  refresh: async () => {},
});

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [contentRes, noticesRes, eventsRes] = await Promise.all([
        api.getSiteContent(),
        api.getNotices(),
        api.getEvents(),
      ]);
      setContent({ ...DEFAULT_SITE_CONTENT, ...contentRes.content });
      setNotices(noticesRes.items || []);
      setEvents(eventsRes.items || []);
      setApiConnected(true);
    } catch {
      // Gracefully keep authentic default institutional content if API is offline
      setApiConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <SiteContentContext.Provider value={{ content, notices, events, loading, apiConnected, refresh }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
