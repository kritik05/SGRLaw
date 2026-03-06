import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Inquiries
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // News (Mocked/Proxy from external API)
  // Since we don't have an external API key right now, we can provide a realistic mock of Indian legal news, 
  // or use a free public RSS/news API. I'll mock realistic recent legal news to guarantee stability.
  app.get(api.news.list.path, async (req, res) => {
    const dummyNews = [
      {
        title: "Supreme Court Issues New Guidelines on Virtual Hearings",
        description: "The Supreme Court of India has issued comprehensive guidelines for the continuation of virtual hearings, ensuring broader access to justice across the country.",
        url: "https://www.livelaw.in/",
        publishedAt: new Date().toISOString(),
        source: "LiveLaw"
      },
      {
        title: "Delhi High Court Stresses on Mediation in Commercial Disputes",
        description: "In a recent ruling, the Delhi High Court emphasized the importance of mandatory pre-institution mediation under the Commercial Courts Act.",
        url: "https://www.barandbench.com/",
        publishedAt: new Date(Date.now() - 86400000).toISOString(),
        source: "Bar & Bench"
      },
      {
        title: "Court Fees (Delhi Amendment) Act 2026 Shows Positive Results",
        description: "The recent amendment ensuring a 100% refund of court fees for private mutual settlements has led to a 40% increase in out-of-court dispute resolutions.",
        url: "https://www.livelaw.in/",
        publishedAt: new Date(Date.now() - 172800000).toISOString(),
        source: "Legal News India"
      },
      {
        title: "New AI Framework Proposed for Document Analysis in Indian Courts",
        description: "The Ministry of Law and Justice proposes a framework to integrate AI tools for faster document analysis in trial courts to reduce pendency.",
        url: "https://www.barandbench.com/",
        publishedAt: new Date(Date.now() - 259200000).toISOString(),
        source: "Bar & Bench"
      },
      {
        title: "Reforms in Arbitration and Conciliation Act Expected Next Session",
        description: "Parliament is likely to consider amendments to the Arbitration and Conciliation Act to make India a hub for international commercial arbitration.",
        url: "https://www.livelaw.in/",
        publishedAt: new Date(Date.now() - 345600000).toISOString(),
        source: "LiveLaw"
      }
    ];

    res.json(dummyNews);
  });

  return httpServer;
}
