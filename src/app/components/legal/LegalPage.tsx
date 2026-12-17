"use client";

import * as React from "react";
import { Box, Container, Typography } from "@mui/material";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const TEXT_MUTED = "#8E8E93";

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "var(--INK)",
        color: "var(--TEXT)",
        pt: { xs: 14, md: 18 },
        pb: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="md">
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: 30, md: 42 },
            fontWeight: 700,
            color: "var(--GOLD)",
            mb: 1,
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ fontSize: 14, color: TEXT_MUTED, mb: 3 }}>
          Last updated: {updated}
        </Typography>
        <Typography sx={{ fontSize: 16, lineHeight: 1.8, mb: 5 }}>
          {intro}
        </Typography>

        {sections.map((section) => (
          <Box
            key={section.heading || section.paragraphs?.[0]}
            sx={{ mb: 4, mt: section.heading ? 0 : -2 }}
          >
            {section.heading && (
              <Typography
                component="h2"
                sx={{ fontSize: { xs: 20, md: 22 }, fontWeight: 700, mb: 1.5 }}
              >
                {section.heading}
              </Typography>
            )}

            {section.paragraphs?.map((p) => (
              <Typography
                key={p}
                sx={{
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: TEXT_MUTED,
                  mb: 1.5,
                }}
              >
                {p}
              </Typography>
            ))}

            {section.bullets && (
              <Box
                component="ul"
                sx={{ m: 0, pl: 3, color: TEXT_MUTED, fontSize: 15 }}
              >
                {section.bullets.map((b) => (
                  <Box component="li" key={b} sx={{ lineHeight: 1.8, mb: 0.5 }}>
                    {b}
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        ))}
      </Container>
    </Box>
  );
}