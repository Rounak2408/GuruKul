import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/schoolIdentity';
import { DEFAULT_EVENTS, DEFAULT_NOTICES } from '../data/defaultSchoolUpdates';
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
  notices: DEFAULT_NOTICES,
  events: DEFAULT_EVENTS,
  loading: false,
  apiConnected: false,
  refresh: async () => {},
});

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [notices, setNotices] = useState<NoticeItem[]>(DEFAULT_NOTICES);
  const [events, setEvents] = useState<EventItem[]>(DEFAULT_EVENTS);
  const [loading, setLoading] = useState(false);
  const [apiConnected, setApiConnected] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [contentRes, noticesRes, eventsRes] = await Promise.all([
        api.getSiteContent(),
        api.getNotices(),
        api.getEvents(),
      ]);
      if (contentRes?.content) {
        setContent({ ...DEFAULT_SITE_CONTENT, ...contentRes.content });
      }
      if (Array.isArray(noticesRes?.items) && noticesRes.items.length > 0) {
        setNotices(noticesRes.items);
      }
      if (Array.isArray(eventsRes?.items) && eventsRes.items.length > 0) {
        setEvents(eventsRes.items);
      }
      setApiConnected(true);
    } catch {
      // Gracefully serve verified authentic institutional defaults when API is offline / static deploy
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
