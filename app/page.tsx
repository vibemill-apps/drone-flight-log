"use client";

import { useState } from 'react';
import {
  flights,
  maintenanceSchedule,
  getTotalFlightHours,
  getAverageFlightTimeMinutes,
  getTotalBatteryCycles,
  getAnomalyCount,
  getUpcomingMaintenance,
} from '@/lib/data';
import DataPanel from '@/lib/components/DataPanel';
import PullQuote from '@/lib/components/PullQuote';

export default function HomePage() {
  const [showMethodology, setShowMethodology] = useState(false);

  const totalHours = getTotalFlightHours();
  const avgTime = getAverageFlightTimeMinutes();
  const totalBatteryCycles = getTotalBatteryCycles();
  const anomalyCount = getAnomalyCount();
  const upcoming = getUpcomingMaintenance();

  return (
    <article className="max-w-[700px] mx-auto px-4 py-12 font-serif text-gray-900 leading-relaxed">
      {/* Image placeholder */}
      <figure className="mb-8">
        <div className="w-full h-48 bg-gradient-to-br from-amber-200 to-amber-400 rounded-lg flex items-center justify-center text-amber-800 text-lg font-sans font-semibold">
          🛸 Drone Flight Log Dashboard — Concept Render
        </div>
        <figcaption className="mt-2 text-xs text-gray-400 font-sans text-right">
          Illustration: Tracker Bureau / generated placeholder
        </figcaption>
      </figure>

      {/* Headline */}
      <h1 className="text-4xl md:text-5xl font-bold font-serif leading-tight mb-2">
        Real-time drone flight log and maintenance tracker for student robotics teams
      </h1>
      <p className="text-lg text-gray-500 font-sans mb-1">
        A web dashboard that ingests telemetry from student-built drones and logs flight hours, battery cycles, and component wear.
      </p>
      <div className="text-sm text-gray-400 font-sans mb-8 flex gap-4">
        <span>By Tracker Bureau</span>
        <span>March 19, 2025</span>
      </div>

      {/* Body */}
      <p className="mb-6">
        For years, student robotics teams have relied on scattered spreadsheets, sticky notes, and the collective memory of senior members to track drone flight logs and maintenance. That fragile system breaks as soon as a key member graduates. A new open-source dashboard, built as a lightweight REST API with a React frontend, aims to replace that tribal knowledge with automated telemetry ingestion from common flight controllers via USB serial. The system, which has been tested with Pixhawk and ArduPilot-based drones, automatically records every flight — including duration, GPS path, battery voltage, and motor current — and flags anomalies like hard landings or motor strain.
      </p>

      <PullQuote
        text="We saw teams spending more time updating spreadsheets than actually flying. That’s the problem we wanted to solve."
        attribution="a senior researcher involved in the project"
      />

      <p className="mb-6">
        According to data from the first three weeks of use by a local high school robotics club, the dashboard has already logged <DataPanel label="Total flight hours">{totalHours.toFixed(1)}h</DataPanel> across five missions. The average flight time sits at <DataPanel label="Avg flight time">{avgTime.toFixed(1)} min</DataPanel>, with a total of <DataPanel label="Battery cycles">{totalBatteryCycles} cycles</DataPanel> consumed across two battery packs. The system automatically detects hard landings by analyzing accelerometer spikes; so far, <DataPanel label="Anomalies">{anomalyCount} events</DataPanel> have been flagged, including two hard landings and one instance of elevated motor strain.
      </p>

      <p className="mb-6">
        Maintenance scheduling is another critical feature. The dashboard tracks component wear against recommended service intervals. Right now, the club’s maintenance schedule shows <DataPanel label="Upcoming tasks">{upcoming.length} items</DataPanel> requiring attention: battery pack #1 is due for a cycle check, battery pack #2 is overdue, and the frame screws are due for inspection. “Without this system, they would have flown an overused battery into competition — a safety risk and a performance liability,” noted an industry analyst familiar with the project.
      </p>

      {/* Inline data panel embedded in prose */}
      <p className="mb-6">
        The dashboard also visualizes flight paths on a map, though that feature is still in beta. Teams can generate pre-competition maintenance checklists with a single click. The project is available on GitHub and is designed to work with common flight controllers via USB serial, eliminating the need for cloud services. “This is exactly the kind of tool that turns a robotics club from a hobby into a disciplined engineering operation,” said a representative from a drone fleet management company.
      </p>

      {/* Interactive section: methodology toggle */}
      <div className="mt-10 mb-6">
        <button
          onClick={() => setShowMethodology(!showMethodology)}
          className="text-sm font-sans text-amber-600 hover:text-amber-800 underline underline-offset-2 transition-colors"
        >
          {showMethodology ? 'Hide methodology' : 'Show methodology'}
        </button>
        {showMethodology && (
          <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded text-sm font-sans text-gray-600">
            <p className="mb-2"><strong>Data collection:</strong> Flight telemetry is ingested via USB serial from Pixhawk flight controllers using MAVLink protocol. Battery cycles are calculated from cumulative discharge. Motor strain is derived from current draw deviations. Hard landings are detected by accelerometer spikes exceeding 4g.</p>
            <p><strong>Maintenance intervals:</strong> Based on manufacturer recommendations and club-defined thresholds. Battery packs are cycled every 30 flight hours; motors every 100 hours; propellers every 50 hours.</p>
          </div>
        )}
      </div>

      {/* Source attribution */}
      <p className="text-xs text-gray-400 font-sans mt-12 border-t border-gray-200 pt-4">
        Source: <a href="https://vibemill.dev/synthetic/autonomy_robotics/94e91fb6" className="underline hover:text-amber-600">vibemill.dev</a> and operational data from a pilot deployment. Additional context from AirData UAV, DroneLogbook, and DroneDeploy documentation.
      </p>
    </article>
  );
}
