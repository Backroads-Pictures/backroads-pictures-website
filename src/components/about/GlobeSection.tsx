"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import * as THREE from "three";

// ─── Shooting locations ───
const LOCATIONS = [
  // ── US ──
  { name: "Alaska", lat: 64.2, lng: -152.5 },
  { name: "Hawaii", lat: 21.3, lng: -157.8 },
  { name: "Florida", lat: 25.8, lng: -80.2 },
  { name: "Tennessee", lat: 36.2, lng: -86.8 },
  { name: "California", lat: 34.1, lng: -118.2 },
  { name: "New York", lat: 40.7, lng: -74.0 },
  // ── Latin America (major countries, spaced out) ──
  { name: "Mexico", lat: 19.4, lng: -99.1 },
  { name: "Guatemala", lat: 14.6, lng: -90.5 },
  { name: "Costa Rica", lat: 9.9, lng: -84.1 },
  { name: "Panama", lat: 9.0, lng: -79.5 },
  { name: "Cuba", lat: 23.1, lng: -82.4 },
  { name: "Dominican Republic", lat: 18.5, lng: -69.9 },
  { name: "Colombia", lat: 4.7, lng: -74.1 },
  { name: "Venezuela", lat: 10.5, lng: -66.9 },
  { name: "Ecuador", lat: -0.2, lng: -78.5 },
  { name: "Peru", lat: -12.0, lng: -77.0 },
  { name: "Bolivia", lat: -16.5, lng: -68.1 },
  { name: "Brazil", lat: -15.8, lng: -47.9 },
  { name: "Chile", lat: -33.4, lng: -70.6 },
  { name: "Argentina", lat: -34.6, lng: -58.4 },
  { name: "Uruguay", lat: -34.9, lng: -56.2 },
  // ── Europe (well-spaced representatives) ──
  { name: "Iceland", lat: 64.1, lng: -21.9 },
  { name: "Ireland", lat: 53.3, lng: -6.3 },
  { name: "UK", lat: 51.5, lng: -0.1 },
  { name: "Portugal", lat: 38.7, lng: -9.1 },
  { name: "Spain", lat: 40.4, lng: -3.7 },
  { name: "France", lat: 48.9, lng: 2.3 },
  { name: "Germany", lat: 52.5, lng: 13.4 },
  { name: "Switzerland", lat: 46.9, lng: 7.4 },
  { name: "Italy", lat: 41.9, lng: 12.5 },
  { name: "Croatia", lat: 45.8, lng: 16.0 },
  { name: "Greece", lat: 37.9, lng: 23.7 },
  { name: "Turkey", lat: 41.0, lng: 28.9 },
  { name: "Romania", lat: 44.4, lng: 26.1 },
  { name: "Poland", lat: 52.2, lng: 21.0 },
  { name: "Ukraine", lat: 50.5, lng: 30.5 },
  { name: "Finland", lat: 60.2, lng: 24.9 },
  { name: "Sweden", lat: 59.3, lng: 18.1 },
  { name: "Norway", lat: 59.9, lng: 10.7 },
  { name: "Denmark", lat: 55.7, lng: 12.6 },
  // ── Africa ──
  { name: "Morocco", lat: 34.0, lng: -6.8 },
  { name: "Senegal", lat: 14.7, lng: -17.5 },
  { name: "Egypt", lat: 30.0, lng: 31.2 },
  { name: "Kenya", lat: -1.3, lng: 36.8 },
  { name: "Uganda", lat: 0.3, lng: 32.6 },
  { name: "Rwanda", lat: -1.9, lng: 29.9 },
  { name: "South Africa", lat: -33.9, lng: 18.4 },
  // ── South & Central Asia ──
  { name: "India", lat: 28.6, lng: 77.2 },
  { name: "Nepal", lat: 27.7, lng: 85.3 },
  { name: "Bhutan", lat: 27.5, lng: 89.6 },
  // ── Southeast Asia ──
  { name: "Vietnam", lat: 21.0, lng: 105.8 },
  { name: "Thailand", lat: 13.8, lng: 100.5 },
  { name: "Cambodia", lat: 11.6, lng: 104.9 },
  { name: "Indonesia", lat: -6.2, lng: 106.8 },
  // ── East Asia ──
  { name: "Japan", lat: 35.7, lng: 139.7 },
  { name: "Beijing", lat: 39.9, lng: 116.4 },
  { name: "Shanghai", lat: 31.2, lng: 121.5 },
  // ── Oceania ──
  { name: "Australia", lat: -33.9, lng: 151.2 },
  { name: "New Zealand", lat: -36.8, lng: 174.8 },
  // ── Pacific Islands ──
  { name: "Palau", lat: 7.5, lng: 134.6 },
  { name: "Vanuatu", lat: -17.7, lng: 168.3 },
  { name: "Fiji", lat: -18.1, lng: 178.0 },
  { name: "Cook Islands", lat: -21.2, lng: -159.8 },
  { name: "Tahiti", lat: -17.5, lng: -149.5 },
];

const GLOBE_RADIUS = 1.5;
const LINE_SPREAD = 12;

// ─── Continent outlines (high-detail coastlines) ───
const CONTINENT_OUTLINES: [number, number][][] = [
  // ── Africa (clockwise from Strait of Gibraltar) ──
  [
    // Mediterranean coast: Morocco → Tunisia
    [35.8, -5.3], [35.9, -5.0], [35.4, -2.4], [36.4, 1.2], [36.7, 3.1],
    [36.9, 6.6], [37.1, 8.9], [37.3, 9.8], [37.0, 10.8], [34.5, 11.3],
    [33.9, 10.1], [34.2, 11.5],
    // Libya coast
    [32.9, 12.3], [32.4, 15.1], [31.0, 16.5], [30.8, 18.0],
    [31.0, 20.0], [32.1, 23.1], [31.5, 25.2],
    // Egypt Mediterranean coast → Suez
    [31.5, 27.2], [31.2, 29.9], [31.5, 30.5], [31.5, 32.0],
    [30.4, 32.6], [29.5, 32.6],
    // Red Sea coast (Egypt → Eritrea → Djibouti)
    [27.2, 33.8], [24.0, 35.5], [22.0, 36.8], [19.6, 37.2],
    [17.8, 38.6], [15.6, 39.6], [14.0, 41.0], [12.5, 43.0],
    [11.6, 43.3],
    // Horn of Africa
    [11.0, 45.0], [11.5, 49.0], [11.8, 50.4], [10.4, 51.0],
    [8.0, 49.5], [5.5, 47.0], [4.0, 46.0], [2.0, 45.3],
    // East coast south: Somalia → Mozambique
    [0.0, 42.5], [-1.3, 41.0], [-4.1, 39.6], [-6.8, 39.3],
    [-8.5, 39.5], [-10.2, 40.2], [-12.5, 40.0], [-14.5, 40.6],
    [-16.0, 39.8], [-18.0, 37.0], [-19.8, 34.9], [-22.0, 35.5],
    [-23.5, 35.5], [-25.5, 33.5], [-27.0, 32.7], [-28.8, 32.1],
    [-30.5, 30.8], [-32.0, 29.0], [-33.0, 28.0], [-34.0, 25.8],
    // Southern tip
    [-34.8, 20.0], [-34.4, 18.5], [-33.9, 18.0], [-33.1, 17.9],
    // West coast: South Africa → Namibia → Angola → Congo
    [-32.5, 18.1], [-31.0, 17.6], [-29.0, 16.5], [-27.0, 15.2],
    [-24.5, 14.5], [-22.5, 14.0], [-19.5, 12.7], [-17.8, 12.0],
    [-15.0, 12.1], [-12.5, 13.5], [-10.5, 13.8], [-8.5, 13.2],
    [-6.0, 12.3], [-4.3, 11.8], [-2.5, 10.2], [-0.7, 9.3],
    // Gulf of Guinea: Cameroon → Nigeria → Ghana → Senegal
    [1.5, 9.4], [2.3, 9.6], [4.0, 9.8], [4.5, 8.5],
    [6.3, 5.5], [6.4, 3.3], [6.3, 2.5], [6.2, 1.0],
    [5.6, -1.5], [5.2, -3.0], [4.8, -5.0], [4.3, -7.5],
    [5.5, -9.5], [6.5, -10.8], [7.5, -13.0], [8.5, -13.3],
    [9.8, -14.5], [11.5, -15.7], [12.3, -16.5], [14.7, -17.4],
    // Mauritania → Western Sahara → Morocco
    [16.5, -16.5], [18.0, -16.0], [20.8, -17.0], [23.0, -16.2],
    [25.0, -14.8], [27.7, -13.2], [29.5, -10.5], [30.4, -9.8],
    [32.0, -8.0], [33.5, -7.5], [35.8, -5.3],
  ],
  // ── South America ──
  [
    // Caribbean coast: Venezuela → Guianas
    [12.5, -71.5], [11.8, -70.2], [10.7, -68.0], [10.6, -66.0],
    [10.5, -64.0], [10.7, -62.0], [10.4, -61.0], [8.5, -60.0],
    [7.0, -57.5], [6.0, -55.0], [5.0, -52.5], [4.3, -51.6],
    // Brazil east coast (the distinctive bulge)
    [2.8, -50.5], [1.5, -49.0], [0.0, -47.0], [-1.0, -44.3],
    [-2.5, -41.0], [-3.0, -38.5], [-4.0, -37.5], [-5.5, -35.2],
    [-7.2, -34.8], [-8.4, -35.0], [-10.5, -36.5], [-12.6, -38.2],
    [-13.5, -38.9], [-15.0, -39.0], [-16.5, -39.2], [-18.3, -39.8],
    [-20.3, -40.3], [-22.0, -41.0], [-23.0, -43.2], [-24.0, -46.3],
    [-25.3, -48.5], [-26.3, -48.6], [-28.5, -48.7], [-29.3, -49.7],
    // Southern coast: Uruguay → Argentina → Patagonia
    [-31.0, -51.0], [-33.0, -52.5], [-34.5, -55.0], [-35.5, -56.7],
    [-37.0, -57.0], [-38.0, -57.5], [-39.0, -62.0], [-40.8, -63.5],
    [-42.5, -64.0], [-43.5, -65.5], [-45.5, -67.0], [-47.5, -66.0],
    [-50.0, -68.5], [-51.5, -69.5], [-52.3, -70.0], [-53.8, -70.9],
    // Tierra del Fuego → Strait of Magellan
    [-54.5, -69.5], [-55.0, -67.5], [-54.8, -65.0],
    // Pacific coast north: Chile → Peru → Ecuador
    [-53.0, -70.5], [-51.5, -73.0], [-49.0, -74.0], [-47.0, -75.5],
    [-44.5, -74.0], [-42.5, -73.5], [-40.5, -73.5], [-38.0, -73.5],
    [-35.0, -72.0], [-33.4, -71.5], [-30.0, -71.3], [-27.0, -70.5],
    [-24.0, -70.5], [-22.0, -70.1], [-19.5, -70.2], [-18.3, -70.4],
    [-16.5, -73.0], [-14.2, -76.2], [-12.0, -77.0], [-10.5, -78.5],
    [-7.5, -80.0], [-5.5, -81.0], [-3.5, -80.2], [-1.5, -80.0],
    [0.0, -80.0], [1.5, -79.5], [3.0, -78.0], [5.0, -77.5],
    [7.0, -77.5], [8.5, -77.0], [10.5, -75.5], [11.5, -72.0],
    [12.5, -71.5],
  ],
  // ── North America (clockwise from Arctic) ──
  [
    // Arctic coast: east to west
    [75.0, -95.0], [73.5, -88.0], [73.0, -85.0], [70.5, -79.0],
    [70.0, -76.0], [67.5, -76.0], [65.0, -73.5], [64.0, -68.0],
    [62.5, -66.0], [60.5, -64.5],
    // Labrador & Newfoundland
    [58.5, -63.0], [56.0, -60.5], [54.0, -57.0], [53.0, -56.0],
    [52.0, -55.5], [48.5, -53.0], [47.5, -53.0], [46.6, -52.6],
    [47.5, -55.5], [47.0, -57.5], [46.5, -59.0], [45.5, -61.0],
    [44.6, -63.6],
    // Maritime & New England coast
    [43.8, -66.0], [43.5, -65.5], [42.5, -66.5], [42.0, -70.0],
    [41.6, -70.5], [41.3, -71.8], [41.0, -72.5], [40.6, -74.0],
    // Mid-Atlantic & Southeast
    [39.5, -74.5], [38.5, -75.5], [37.5, -76.0], [36.5, -76.0],
    [35.5, -75.5], [34.5, -77.0], [33.5, -78.0], [32.5, -79.5],
    [32.0, -80.8], [31.0, -81.3], [30.5, -81.5],
    // Florida peninsula
    [29.5, -81.0], [28.5, -80.5], [27.5, -80.2], [26.5, -80.0],
    [25.5, -80.3], [25.0, -80.7], [24.5, -81.5], [24.7, -81.8],
    [25.5, -81.8], [26.2, -82.0], [27.0, -82.5], [28.0, -82.8],
    [28.5, -83.0], [29.5, -83.5], [30.0, -84.0],
    // Gulf coast: Florida panhandle → Texas
    [30.3, -85.5], [30.3, -87.0], [30.2, -88.5], [29.5, -89.5],
    [29.0, -89.2], [29.3, -90.5], [29.5, -91.5], [29.3, -93.5],
    [29.0, -95.0], [28.5, -96.5], [27.0, -97.3], [26.0, -97.2],
    // Mexico Gulf coast → Isthmus of Tehuantepec
    [24.0, -97.5], [22.5, -97.5], [21.0, -97.3], [20.0, -96.5],
    [19.5, -96.0], [18.5, -94.5], [16.5, -95.0],
    // Mexico Pacific coast north
    [16.0, -96.0], [16.5, -99.0], [17.0, -101.0], [18.0, -102.5],
    [19.5, -105.3], [21.0, -105.5], [22.8, -106.0],
    // Baja California
    [23.5, -106.5], [23.0, -110.0], [24.5, -110.5], [25.5, -111.5],
    [28.0, -112.5], [30.0, -114.5], [31.5, -115.0], [32.5, -117.0],
    // US Pacific coast
    [32.7, -117.2], [33.5, -118.0], [34.0, -118.5], [34.5, -120.5],
    [35.5, -121.0], [36.5, -121.8], [37.8, -122.4], [38.5, -123.0],
    [39.0, -123.5], [40.5, -124.3], [42.0, -124.5], [43.5, -124.2],
    [46.0, -124.0], [47.5, -124.5], [48.5, -124.7],
    // Pacific Northwest & BC
    [49.0, -125.5], [50.0, -127.5], [51.0, -127.8], [51.5, -128.0],
    [52.5, -128.5], [54.0, -130.0], [55.0, -130.5], [56.5, -132.5],
    [57.5, -135.0], [58.0, -136.0], [59.0, -136.5],
    // Alaska
    [59.8, -136.5], [60.0, -140.0], [60.5, -145.0], [61.0, -150.0],
    [60.0, -152.0], [59.0, -157.0], [58.5, -162.0], [60.0, -165.0],
    [62.0, -166.5], [64.5, -164.0], [66.0, -164.5],
    [68.0, -165.5], [70.0, -161.5], [71.3, -156.8],
    // Arctic Alaska coast east → Canada
    [71.0, -152.0], [70.8, -148.5], [70.5, -143.0],
    [70.0, -139.0], [69.5, -137.0],
    [70.0, -130.0], [71.5, -120.0], [73.0, -110.0], [75.0, -95.0],
  ],
  // Yucatan peninsula
  [
    [18.5, -91.5], [19.5, -90.5], [20.5, -90.0], [21.2, -89.5],
    [21.5, -87.5], [21.3, -86.8], [20.5, -87.0], [19.5, -87.5],
    [18.5, -88.0], [18.0, -88.5],
  ],
  // Central America (Caribbean side)
  [
    [18.0, -88.5], [17.0, -88.2], [16.0, -88.5], [15.5, -87.5],
    [14.5, -87.5], [13.5, -84.0], [12.5, -83.5], [11.0, -83.8],
    [10.0, -83.5], [9.5, -82.5], [9.0, -79.5], [8.0, -77.5],
  ],
  // Central America (Pacific side)
  [
    [16.5, -95.0], [15.5, -93.0], [14.0, -90.5], [13.5, -89.5],
    [13.0, -88.0], [12.0, -87.5], [11.0, -86.0], [10.5, -85.5],
    [9.5, -84.0], [8.5, -83.0], [8.0, -82.5], [7.5, -78.0],
  ],
  // ── Europe (Atlantic coast: Iberia → Scandinavia) ──
  [
    // Iberian peninsula
    [36.0, -5.6], [36.7, -6.3], [37.0, -7.5], [37.0, -8.5],
    [38.7, -9.4], [39.5, -9.4], [40.3, -8.8], [41.2, -8.8],
    [42.0, -8.8], [43.0, -9.2], [43.3, -8.3], [43.5, -8.0],
    // Bay of Biscay → France
    [43.5, -3.8], [43.4, -1.8], [44.0, -1.3], [45.5, -1.2],
    [46.2, -1.8], [47.3, -2.5], [48.4, -4.8], [48.7, -3.5],
    // Brittany → Normandy → Channel
    [48.6, -3.0], [48.8, -1.5], [49.3, -1.3], [49.7, -1.9],
    // Southwest England → Wales
    [50.5, -5.0], [51.2, -4.5], [51.6, -5.0],
    // Southeast England
    [51.5, 1.2], [52.0, 1.7], [53.0, 0.0],
    // Northeast England → Scotland
    [54.0, -1.5], [55.0, -1.8], [55.5, -2.0],
    [56.5, -3.5], [57.5, -4.0], [58.0, -5.0], [58.5, -3.0],
    // North Sea coast: Netherlands → Denmark
    [53.5, 5.0], [53.0, 6.5], [55.0, 8.5], [55.7, 8.0],
    [57.0, 10.0], [57.7, 10.5], [58.0, 11.0],
    // Norway coast
    [59.5, 5.0], [60.5, 5.0], [62.0, 5.5], [63.4, 10.4],
    [65.0, 12.0], [66.0, 13.0], [68.0, 15.0], [70.0, 19.0],
    [71.0, 25.8],
  ],
  // ── Europe (Mediterranean: Gibraltar → Turkey) ──
  [
    // Spain Med coast
    [36.0, -5.6], [36.3, -4.5], [36.7, -2.5], [37.5, -1.0],
    [38.3, -0.3], [39.5, 0.3], [40.5, 0.5], [41.3, 2.1],
    // French Riviera → Italian Riviera
    [42.5, 3.0], [43.3, 3.5], [43.5, 4.0], [43.3, 5.0],
    [43.5, 6.5], [44.0, 8.0], [44.3, 8.9],
    // Italian peninsula (boot shape)
    [44.0, 9.8], [43.5, 10.3], [42.5, 11.0], [41.9, 12.5],
    [41.2, 13.5], [40.8, 14.0], [40.5, 14.8], [40.0, 15.5],
    [39.5, 16.0], [39.0, 16.5], [38.7, 16.5], [38.1, 15.6],
    // Toe → across to heel
    [37.9, 15.6], [37.5, 15.1], [38.0, 16.2], [38.5, 16.5],
    [39.0, 17.0], [40.0, 18.5], [40.5, 18.5],
    // Adriatic coast going south → Greece
    [40.0, 19.5], [39.6, 20.0], [39.0, 20.5], [38.5, 20.5],
    [38.0, 21.5], [37.7, 21.5],
    // Peloponnese
    [37.5, 22.0], [36.8, 22.3], [36.4, 22.5], [36.4, 23.0],
    // Aegean → Turkey
    [37.5, 24.0], [38.3, 24.5], [38.5, 26.0], [39.5, 26.0],
    [40.0, 26.0], [40.5, 27.5], [41.0, 29.0],
  ],
  // ── Europe (Baltic & east coast) ──
  [
    // Scandinavia east → Finland → Baltic
    [71.0, 25.8], [70.5, 28.0], [70.0, 32.0], [69.0, 33.0],
    [67.5, 33.5], [66.5, 30.0], [65.5, 29.5], [64.5, 28.0],
    // Finland/Gulf of Finland
    [63.5, 28.0], [62.0, 29.5], [60.5, 28.0], [60.2, 25.0],
    [59.3, 24.4], [59.5, 23.0], [59.8, 22.5],
    // Baltic states → Poland
    [59.0, 21.0], [57.5, 22.0], [56.0, 21.0], [55.5, 20.0],
    [54.5, 18.5], [54.5, 14.2], [53.5, 14.3],
    // Germany → Austria → Adriatic
    [52.5, 14.5], [51.0, 14.5], [50.0, 14.5], [48.5, 17.0],
    [48.0, 17.0], [47.5, 17.5], [47.0, 18.5], [46.5, 17.0],
    [46.0, 16.0], [45.5, 14.5], [45.5, 14.0], [45.0, 13.8],
    // Down Adriatic (Croatian coast → Montenegro)
    [44.5, 14.5], [43.5, 15.5], [43.0, 16.5], [42.5, 18.0],
    [42.0, 18.5], [41.5, 19.5], [41.0, 29.0],
  ],
  // ── Middle East & Arabian Peninsula ──
  [
    // Turkey south coast → Levant
    [41.0, 29.0], [40.5, 30.0], [39.0, 35.5], [37.0, 36.0],
    [36.2, 36.0], [35.8, 36.0], [35.0, 35.8],
    // Levant coast
    [34.5, 36.0], [33.5, 35.5], [33.0, 35.2], [32.5, 34.8],
    [32.0, 34.5], [31.5, 34.3], [31.0, 34.5],
    // Sinai → Red Sea
    [30.0, 34.8], [29.5, 34.8], [28.5, 33.2], [27.8, 34.0],
    // Arabian Red Sea coast
    [26.5, 36.0], [24.0, 38.0], [22.0, 39.5], [19.5, 41.0],
    [17.0, 42.0], [15.0, 42.5], [12.5, 43.5], [12.0, 45.0],
    // Gulf of Aden → Oman
    [14.0, 48.5], [16.5, 52.5], [19.0, 57.0], [20.0, 58.0],
    [22.0, 59.5],
    // UAE → Qatar → Persian Gulf
    [23.5, 58.5], [24.0, 57.0], [25.3, 56.3], [25.5, 55.5],
    [26.0, 56.3], [26.0, 56.0], [26.2, 51.5], [26.0, 50.5],
    // Kuwait → Iraq → Iran coast to Pakistan
    [29.0, 49.0], [30.0, 48.5], [30.5, 47.5],
  ],
  // ── India & Southeast Asia ──
  [
    // Iran → Pakistan coast
    [30.5, 47.5], [29.0, 50.5], [27.0, 56.5], [25.5, 57.5],
    [25.2, 60.5], [25.0, 62.5], [24.8, 66.0],
    // Pakistan → India west coast
    [23.5, 68.0], [22.5, 69.0], [21.5, 72.0], [20.5, 72.8],
    [19.0, 73.0], [17.5, 73.2], [16.0, 73.5], [15.0, 74.0],
    [14.0, 74.5], [12.5, 75.0], [11.5, 75.8], [10.5, 76.0],
    [9.0, 76.5], [8.0, 77.0],
    // India southern tip (Cape Comorin)
    [7.5, 77.5], [7.0, 78.0], [8.0, 78.0],
    // India east coast (Coromandel)
    [9.5, 79.0], [10.5, 80.0], [11.5, 80.0], [13.0, 80.3],
    [14.5, 80.2], [16.0, 82.3], [17.5, 83.5], [19.0, 85.0],
    [20.0, 87.0], [21.0, 87.0],
    // Bangladesh → Myanmar
    [22.0, 88.5], [22.5, 91.5], [21.5, 92.0], [20.0, 92.5],
    [18.0, 94.5], [16.0, 97.5],
    // Thailand → Malay Peninsula
    [14.0, 99.5], [13.0, 99.5], [12.0, 99.5], [10.0, 98.5],
    [8.0, 98.5], [6.5, 100.0], [5.0, 103.0], [3.0, 103.5],
    [1.5, 104.0], [1.0, 104.0],
  ],
  // ── East Asia coast ──
  [
    // Malay → Vietnam → China
    [1.0, 104.0], [1.5, 109.0], [4.5, 114.0], [7.0, 116.5],
    [10.5, 109.0], [12.0, 109.0], [14.0, 109.2],
    [16.0, 108.0], [18.0, 106.5],
    // Vietnam → Hainan
    [20.0, 106.5], [21.0, 107.8], [21.5, 108.5],
    [20.0, 110.3], [18.5, 109.5],
    // South China coast
    [21.5, 110.5], [22.0, 113.5], [23.0, 114.0], [23.5, 117.0],
    [24.5, 118.5], [25.0, 121.5],
    // Taiwan Strait → East China coast
    [26.5, 120.0], [28.2, 121.5], [29.0, 121.8], [30.6, 122.0],
    [31.0, 122.0], [32.0, 121.5],
    // Yangtze → Yellow Sea
    [33.0, 121.0], [34.5, 119.5], [35.0, 119.5], [36.0, 120.5],
    [37.0, 122.5], [37.5, 121.5],
    // Bohai → Liaodong
    [38.5, 118.0], [39.0, 118.0], [39.5, 119.0], [40.0, 120.0],
    [40.5, 121.5], [41.0, 122.5],
    // North Korea → Russia
    [40.0, 124.5], [42.0, 130.5], [43.0, 131.0],
    [44.5, 135.5], [46.0, 138.0], [46.5, 142.0],
    [49.0, 140.0], [51.0, 141.0], [53.0, 142.0],
    [55.0, 142.5], [57.5, 143.0], [59.0, 143.5],
    [59.5, 150.0], [61.0, 155.0], [61.5, 159.0],
    [63.0, 165.0], [64.0, 170.0], [66.0, 178.0],
  ],
  // ── Russia arctic coast ──
  [
    [66.0, 178.0], [68.0, 175.0], [69.5, 170.0], [70.0, 162.0],
    [70.5, 155.0], [71.5, 150.0], [72.0, 140.0], [73.0, 135.0],
    [73.5, 130.0], [73.0, 120.0], [73.5, 110.0], [73.0, 100.0],
    [72.5, 90.0], [73.0, 80.0], [72.5, 75.0], [72.0, 70.0],
    [70.5, 60.0], [69.0, 55.0], [68.0, 50.0], [66.5, 45.0],
    [64.0, 40.0], [60.0, 38.0], [56.0, 38.0],
    [50.0, 37.5], [46.0, 37.0], [43.0, 36.5], [41.0, 29.0],
  ],
  // ── Australia ──
  [
    // Top (Darwin area) clockwise
    [-12.0, 130.0], [-12.5, 131.0], [-11.5, 132.0], [-12.0, 133.5],
    [-14.7, 129.0], [-14.5, 132.5], [-14.8, 135.5], [-15.5, 137.0],
    // East coast north (Gulf of Carpentaria → Queensland)
    [-16.5, 139.5], [-17.5, 141.0], [-16.0, 142.5], [-15.0, 143.5],
    [-14.5, 145.0], [-16.0, 145.5], [-17.0, 146.0], [-19.0, 146.5],
    [-21.0, 149.0], [-22.5, 150.0], [-23.5, 150.5], [-24.5, 152.0],
    [-25.5, 153.0], [-27.0, 153.5], [-28.0, 153.5],
    // East coast south (NSW → Victoria)
    [-29.5, 153.3], [-31.5, 152.5], [-33.0, 151.8], [-33.8, 151.3],
    [-34.5, 150.8], [-36.0, 150.0], [-37.0, 150.0], [-37.5, 150.0],
    // Bass Strait → South Australia
    [-38.5, 146.0], [-38.0, 144.5], [-37.5, 142.0], [-37.0, 140.0],
    [-36.0, 138.0], [-35.5, 137.5], [-35.0, 137.0],
    // Great Australian Bight
    [-34.5, 135.5], [-33.5, 134.0], [-32.5, 133.5], [-32.5, 131.5],
    [-33.0, 129.5], [-33.5, 126.0], [-34.0, 123.0], [-34.0, 121.0],
    [-34.5, 118.0], [-34.0, 116.0],
    // Western Australia coast north
    [-33.5, 115.5], [-31.5, 115.5], [-30.0, 115.0], [-28.5, 114.0],
    [-26.0, 113.5], [-24.0, 113.5], [-22.5, 114.0],
    [-21.5, 115.0], [-20.0, 118.5], [-18.5, 121.0],
    [-17.5, 122.0], [-16.5, 123.0], [-15.5, 124.5],
    [-14.0, 126.0], [-13.0, 128.0], [-12.0, 130.0],
  ],
  // ── Greenland ──
  [
    [60.0, -43.0], [61.5, -42.0], [63.0, -41.5], [64.5, -40.0],
    [66.0, -35.5], [68.0, -30.0], [69.5, -27.0], [71.0, -24.0],
    [73.0, -21.0], [76.0, -18.0], [77.5, -18.0], [79.0, -19.5],
    [80.5, -20.0], [82.0, -24.0], [83.0, -29.0], [83.5, -34.0],
    [83.0, -40.0], [82.5, -45.0], [82.0, -48.0], [81.0, -54.0],
    [79.0, -60.0], [77.5, -65.0], [76.0, -68.0], [74.0, -58.0],
    [72.0, -54.0], [70.0, -52.0], [68.0, -50.0], [66.0, -52.0],
    [64.0, -51.0], [62.0, -49.0], [60.0, -43.0],
  ],
  // ── Korean Peninsula ──
  [
    [35.0, 126.0], [34.5, 127.5], [35.0, 129.0], [36.0, 129.5],
    [37.5, 129.5], [39.0, 128.5], [40.5, 129.5], [42.0, 130.0],
    [43.0, 131.0], [42.0, 129.5], [41.0, 128.5], [40.0, 126.5],
    [39.5, 125.5], [38.5, 125.0], [37.5, 126.5], [36.5, 126.5],
    [35.0, 126.0],
  ],
  // ── Japan (Honshu/Hokkaido) ──
  [
    [31.0, 131.0], [32.5, 131.5], [33.0, 132.5], [33.5, 133.5],
    [34.0, 134.0], [34.5, 135.0], [34.8, 136.5], [35.0, 137.0],
    [35.5, 137.0], [35.5, 139.5], [36.0, 140.0], [36.5, 140.5],
    [38.0, 140.0], [39.5, 140.0], [40.5, 139.5], [41.0, 140.5],
    [41.5, 141.0], [42.0, 141.0], [42.5, 143.0], [43.5, 145.0],
    [45.5, 142.0], [44.5, 143.0], [43.0, 141.5], [42.0, 140.0],
    [41.5, 140.0], [40.5, 140.5], [39.0, 139.5], [37.0, 137.0],
    [35.0, 135.5], [34.0, 133.0], [33.0, 131.0], [31.0, 131.0],
  ],
  // ── Taiwan ──
  [
    [25.0, 121.5], [24.5, 121.5], [23.5, 121.0], [22.5, 120.5],
    [22.0, 120.5], [22.5, 121.0], [23.5, 121.5], [24.0, 121.5],
    [25.0, 121.5],
  ],
  // ── UK (Great Britain) ──
  [
    [50.0, -5.5], [50.2, -5.0], [51.0, -5.0], [51.5, -5.0],
    [51.6, -4.0], [52.0, -4.5], [52.5, -5.0], [53.0, -4.5],
    [53.5, -3.5], [54.0, -3.2], [54.5, -4.0], [54.5, -5.5],
    [55.0, -5.0], [55.5, -5.8], [56.0, -5.5], [56.5, -6.0],
    [57.0, -5.5], [57.5, -5.0], [58.0, -5.0], [58.5, -3.0],
    [57.5, -1.8], [56.5, -2.0], [55.5, -1.5], [54.5, -1.0],
    [54.0, 0.0], [53.5, 0.0], [53.0, 0.5], [52.5, 1.5],
    [52.0, 1.5], [51.5, 1.2], [51.0, 1.3], [50.7, 0.0],
    [50.5, -1.0], [50.7, -2.5], [50.0, -5.5],
  ],
  // ── Ireland ──
  [
    [51.5, -10.0], [51.8, -9.8], [52.0, -10.3], [52.5, -10.0],
    [53.0, -10.0], [53.3, -10.0], [53.5, -9.5], [54.0, -10.0],
    [54.5, -8.5], [55.3, -7.5], [55.2, -6.5], [54.5, -6.0],
    [54.0, -6.0], [53.5, -6.0], [53.0, -6.3], [52.5, -6.3],
    [52.0, -6.5], [51.5, -8.0], [51.5, -9.5], [51.5, -10.0],
  ],
  // ── Madagascar ──
  [
    [-12.3, 49.3], [-13.5, 48.5], [-15.5, 46.0], [-17.0, 44.5],
    [-19.0, 44.3], [-20.0, 44.5], [-22.0, 43.5], [-23.5, 43.8],
    [-25.5, 45.0], [-25.5, 46.5], [-24.0, 47.0], [-22.0, 48.0],
    [-20.0, 48.5], [-18.0, 49.5], [-16.0, 50.0], [-14.5, 49.8],
    [-12.3, 49.3],
  ],
  // ── New Zealand (North Island) ──
  [
    [-34.5, 173.0], [-35.5, 174.0], [-36.5, 174.5], [-37.0, 176.0],
    [-37.5, 177.0], [-38.5, 178.0], [-39.5, 177.0], [-40.5, 176.0],
    [-41.0, 175.5], [-41.5, 174.8], [-41.0, 174.0], [-39.5, 174.0],
    [-38.5, 174.5], [-37.5, 175.0], [-37.0, 174.5], [-36.0, 174.0],
    [-34.5, 173.0],
  ],
  // ── New Zealand (South Island) ──
  [
    [-41.0, 174.0], [-41.5, 172.0], [-42.0, 171.0], [-43.0, 170.5],
    [-43.5, 170.0], [-44.5, 168.5], [-45.5, 167.0], [-46.5, 166.5],
    [-47.0, 167.5], [-46.5, 168.5], [-45.5, 170.5],
    [-44.0, 172.0], [-43.5, 172.5], [-43.0, 173.5],
    [-42.0, 174.0], [-41.5, 174.5], [-41.0, 174.0],
  ],
  // ── Sri Lanka ──
  [
    [9.8, 80.0], [9.0, 80.5], [8.0, 81.5], [7.0, 81.5],
    [6.0, 80.8], [6.0, 80.0], [6.9, 79.8],
    [8.0, 79.8], [9.3, 80.0], [9.8, 80.0],
  ],
  // ── Indonesia (Sumatra) ──
  [
    [5.5, 95.0], [4.5, 97.5], [3.0, 99.0], [2.0, 100.0],
    [0.0, 101.0], [-1.0, 102.5], [-2.0, 104.5],
    [-3.5, 105.5], [-5.5, 105.5], [-6.0, 106.0],
  ],
  // ── Indonesia (Java) ──
  [
    [-6.0, 106.0], [-6.5, 107.0], [-7.0, 109.0], [-7.5, 110.5],
    [-8.0, 112.5], [-8.5, 114.0], [-8.0, 115.0],
  ],
  // ── Indonesia (Borneo) ──
  [
    [7.0, 117.0], [6.0, 118.0], [4.5, 118.5], [3.0, 118.0],
    [2.0, 118.0], [0.5, 117.5], [0.0, 117.0], [-1.0, 116.0],
    [-2.5, 116.0], [-3.5, 116.0], [-4.0, 114.5], [-3.5, 112.0],
    [-2.5, 111.0], [-1.0, 109.5], [0.0, 109.5],
    [1.5, 109.5], [2.5, 111.0], [4.5, 114.0], [6.0, 116.0],
    [7.0, 117.0],
  ],
  // ── Indonesia (Sulawesi) ──
  [
    [-1.5, 121.0], [-2.0, 121.5], [-3.5, 121.5], [-5.0, 120.5],
    [-5.5, 119.5], [-3.5, 118.5], [-2.0, 120.0], [-1.0, 120.5],
    [0.0, 121.0], [0.5, 123.0], [0.0, 124.5], [-1.5, 124.0],
    [-1.5, 121.0],
  ],
  // ── Papua New Guinea ──
  [
    [-2.5, 141.0], [-4.0, 144.5], [-5.5, 146.0], [-6.5, 147.5],
    [-7.5, 148.0], [-8.5, 148.5], [-9.0, 147.5], [-8.0, 146.0],
    [-7.0, 144.5], [-6.0, 142.5], [-5.5, 141.0], [-4.5, 141.0],
    [-3.5, 141.0], [-2.5, 141.0],
  ],
  // ── Philippines (Luzon) ──
  [
    [18.5, 120.5], [17.0, 121.5], [15.5, 121.0], [14.5, 121.0],
    [14.0, 122.0], [13.5, 123.5], [14.0, 124.5], [15.0, 121.5],
    [16.5, 120.5], [18.5, 120.5],
  ],
  // ── Hawaiian Islands (Big Island only) ──
  [
    [20.2, -155.0], [19.7, -155.9], [19.0, -155.7], [19.0, -155.1],
    [19.5, -154.8], [19.9, -155.0], [20.2, -155.0],
  ],
  // ── Japan (Kyushu) ──
  [
    [33.5, 130.0], [33.0, 131.0], [32.0, 131.5], [31.0, 131.0],
    [31.3, 130.5], [32.0, 130.0], [32.7, 130.5], [33.5, 130.0],
  ],
  // ── Japan (Shikoku) ──
  [
    [34.3, 134.0], [33.8, 134.5], [33.0, 133.5], [33.3, 132.5],
    [33.8, 132.8], [34.0, 133.5], [34.3, 134.0],
  ],
  // ── Cuba ──
  [
    [23.2, -82.0], [22.5, -84.0], [22.0, -84.0], [21.5, -83.0],
    [20.0, -77.5], [20.0, -76.0], [20.5, -74.2], [21.5, -77.0],
    [22.0, -79.5], [23.0, -81.0], [23.2, -82.0],
  ],
  // ── Hispaniola (Haiti/Dominican Republic) ──
  [
    [20.0, -72.0], [19.8, -73.5], [19.0, -73.0], [18.2, -72.5],
    [18.0, -71.5], [18.5, -70.0], [19.0, -69.0], [19.5, -69.5],
    [19.8, -70.5], [20.0, -72.0],
  ],
  // ── Jamaica ──
  [
    [18.5, -77.0], [18.2, -78.3], [18.0, -77.5], [17.8, -76.5],
    [18.0, -76.2], [18.5, -77.0],
  ],
  // ── Puerto Rico ──
  [
    [18.5, -66.0], [18.4, -67.2], [18.0, -67.0], [18.0, -65.6],
    [18.3, -65.6], [18.5, -66.0],
  ],
  // ── Iceland ──
  [
    [66.5, -18.0], [66.0, -19.5], [65.5, -22.0], [64.0, -24.0],
    [63.5, -22.5], [63.5, -20.0], [63.8, -18.0], [64.0, -15.5],
    [64.5, -14.0], [65.5, -14.0], [66.0, -15.0], [66.5, -16.5],
    [66.5, -18.0],
  ],
  // ── Corsica ──
  [
    [43.0, 9.5], [42.5, 9.5], [41.5, 9.2], [41.5, 8.8],
    [42.0, 8.5], [42.5, 9.0], [43.0, 9.5],
  ],
  // ── Sardinia ──
  [
    [41.2, 9.5], [40.5, 9.8], [39.2, 9.5], [38.8, 8.5],
    [39.0, 8.2], [40.0, 8.2], [40.8, 8.5], [41.2, 9.5],
  ],
  // ── Sicily ──
  [
    [38.2, 13.0], [37.5, 15.3], [37.0, 15.0], [36.7, 14.5],
    [37.0, 13.5], [37.5, 12.5], [38.0, 12.5], [38.2, 13.0],
  ],
  // ── Crete ──
  [
    [35.5, 24.0], [35.3, 25.5], [35.0, 26.0], [34.9, 25.0],
    [35.0, 24.0], [35.2, 23.5], [35.5, 24.0],
  ],
  // ── Antarctica (approximate coastline) ──
  [
    [-70.0, -60.0], [-69.0, -55.0], [-68.0, -50.0], [-67.5, -45.0],
    [-67.0, -40.0], [-67.5, -35.0], [-68.0, -30.0], [-69.0, -25.0],
    [-69.5, -20.0], [-70.0, -15.0], [-70.5, -10.0], [-70.0, -5.0],
    [-70.0, 0.0], [-69.5, 5.0], [-69.0, 10.0], [-68.5, 15.0],
    [-68.0, 20.0], [-67.5, 25.0], [-67.0, 30.0], [-66.5, 35.0],
    [-66.5, 40.0], [-66.0, 45.0], [-66.0, 50.0], [-66.5, 55.0],
    [-66.5, 60.0], [-67.0, 65.0], [-67.0, 70.0], [-67.5, 75.0],
    [-67.5, 80.0], [-68.0, 85.0], [-68.0, 90.0], [-67.5, 95.0],
    [-67.0, 100.0], [-66.5, 105.0], [-66.0, 110.0], [-66.0, 115.0],
    [-66.5, 120.0], [-66.5, 125.0], [-66.5, 130.0], [-67.0, 135.0],
    [-67.0, 140.0], [-67.0, 145.0], [-67.0, 150.0], [-67.5, 155.0],
    [-68.0, 160.0], [-69.0, 165.0], [-70.0, 170.0], [-71.0, 175.0],
    [-72.0, 180.0],
  ],
  [
    [-72.0, -180.0], [-73.0, -175.0], [-74.0, -170.0], [-75.0, -165.0],
    [-76.0, -160.0], [-77.0, -155.0], [-77.5, -150.0], [-78.0, -145.0],
    [-77.5, -140.0], [-77.0, -135.0], [-76.0, -130.0], [-75.0, -125.0],
    [-74.5, -120.0], [-74.0, -115.0], [-73.5, -110.0], [-73.0, -105.0],
    [-73.0, -100.0], [-73.5, -95.0], [-74.0, -90.0], [-74.5, -85.0],
    [-74.0, -80.0], [-73.0, -75.0], [-72.0, -70.0], [-71.0, -65.0],
    [-70.0, -60.0],
  ],
];

// ─── Utilities ───
function latLngToXYZ(lat: number, lng: number, r: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  ];
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

// ─── Brand colors (RGB 0-1) ───
const COLOR_OUTLINE = [40 / 255, 54 / 255, 24 / 255];  // Mallard Green #283618
const COLOR_MARKER = [188 / 255, 108 / 255, 37 / 255]; // Bourbon #bc6c25
const OUTLINE_ALPHA = 1.0;

// ─── Shaders ───
const LINE_VERT = `
  attribute vec3 aColor;
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const LINE_FRAG = `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  void main() {
    float depthFade = smoothstep(6.5, 4.5, vDepth);
    float a = vAlpha * mix(0.0, 1.0, depthFade);
    gl_FragColor = vec4(vColor, a);
  }
`;

const POINT_VERT = `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_PointSize = aSize * 7.0;
    gl_Position = projectionMatrix * mv;
  }
`;

const POINT_FRAG = `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float depthFade = smoothstep(6.5, 4.5, vDepth);
    // Crisp solid circle with tight anti-aliased edge
    float edge = smoothstep(0.5, 0.45, d);
    float a = edge * vAlpha * mix(0.0, 1.0, depthFade);
    gl_FragColor = vec4(vColor, a);
  }
`;

// ─── Generate continent outline segments ───
function generateOutlines(color: number[]) {
  const positions: number[] = [];
  const colors: number[] = [];
  const alphas: number[] = [];

  for (const outline of CONTINENT_OUTLINES) {
    for (let i = 0; i < outline.length - 1; i++) {
      const [latA, lngA] = outline[i];
      const [latB, lngB] = outline[i + 1];
      const dlat = latB - latA;
      const dlng = lngB - lngA;
      const dist = Math.sqrt(dlat * dlat + dlng * dlng);
      const steps = Math.max(1, Math.ceil(dist / 3.0));
      for (let s = 0; s < steps; s++) {
        const t0 = s / steps;
        const t1 = (s + 1) / steps;
        const ptA = latLngToXYZ(latA + dlat * t0, lngA + dlng * t0, GLOBE_RADIUS);
        const ptB = latLngToXYZ(latA + dlat * t1, lngA + dlng * t1, GLOBE_RADIUS);
        positions.push(...ptA, ...ptB);
        colors.push(
          color[0], color[1], color[2],
          color[0], color[1], color[2],
        );
        alphas.push(OUTLINE_ALPHA, OUTLINE_ALPHA);
      }
    }
  }

  return {
    positions: new Float32Array(positions),
    colors: new Float32Array(colors),
    alphas: new Float32Array(alphas),
    vertexCount: positions.length / 3,
  };
}

// ─── Three.js scene ───
function createGlobeScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const frustumSize = 4.2;
  const camera = new THREE.OrthographicCamera(
    -frustumSize / 2, frustumSize / 2,
    frustumSize / 2, -frustumSize / 2,
    0.1, 100
  );
  camera.position.z = 5.5;

  const group = new THREE.Group();
  scene.add(group);

  // ── Continent outlines ──
  const outlineColor = COLOR_OUTLINE;
  const outlines = generateOutlines(outlineColor);
  const outlineCount = outlines.vertexCount;

  const outlineSpherePos = outlines.positions;
  const outlineLinePos = new Float32Array(outlineCount * 3);
  for (let i = 0; i < outlineCount; i++) {
    outlineLinePos[i * 3] = ((i / (outlineCount - 1)) - 0.5) * LINE_SPREAD;
    outlineLinePos[i * 3 + 1] = 0;
    outlineLinePos[i * 3 + 2] = 0;
  }

  const outlinePosAttr = new THREE.BufferAttribute(new Float32Array(outlineLinePos), 3);
  const outlineColorAttr = new THREE.BufferAttribute(outlines.colors, 3);
  const outlineGeom = new THREE.BufferGeometry();
  outlineGeom.setAttribute("position", outlinePosAttr);
  outlineGeom.setAttribute("aColor", outlineColorAttr);
  outlineGeom.setAttribute("aAlpha", new THREE.BufferAttribute(outlines.alphas, 1));

  const outlineMat = new THREE.ShaderMaterial({
    vertexShader: LINE_VERT,
    fragmentShader: LINE_FRAG,
    transparent: true,
    depthWrite: false,
  });

  group.add(new THREE.LineSegments(outlineGeom, outlineMat));

  // ── Location markers (dots) ──
  const locPts = LOCATIONS.map((l) => latLngToXYZ(l.lat, l.lng, GLOBE_RADIUS));
  const markerCount = locPts.length;

  const markerSpherePos = new Float32Array(markerCount * 3);
  locPts.forEach(([x, y, z], i) => {
    markerSpherePos[i * 3] = x;
    markerSpherePos[i * 3 + 1] = y;
    markerSpherePos[i * 3 + 2] = z;
  });

  const markerLinePos = new Float32Array(markerCount * 3);
  for (let i = 0; i < markerCount; i++) {
    markerLinePos[i * 3] = ((i / Math.max(markerCount - 1, 1)) - 0.5) * LINE_SPREAD * 0.6;
    markerLinePos[i * 3 + 1] = 0;
    markerLinePos[i * 3 + 2] = 0;
  }

  const markerColors = new Float32Array(markerCount * 3);
  const markerAlphas = new Float32Array(markerCount);
  const markerSizes = new Float32Array(markerCount);
  for (let i = 0; i < markerCount; i++) {
    markerColors[i * 3] = COLOR_MARKER[0];
    markerColors[i * 3 + 1] = COLOR_MARKER[1];
    markerColors[i * 3 + 2] = COLOR_MARKER[2];
    markerAlphas[i] = 1.0;
    markerSizes[i] = 3.0;
  }

  const markerPosAttr = new THREE.BufferAttribute(new Float32Array(markerLinePos), 3);
  const markerGeom = new THREE.BufferGeometry();
  markerGeom.setAttribute("position", markerPosAttr);
  markerGeom.setAttribute("aColor", new THREE.BufferAttribute(markerColors, 3));
  markerGeom.setAttribute("aAlpha", new THREE.BufferAttribute(markerAlphas, 1));
  markerGeom.setAttribute("aSize", new THREE.BufferAttribute(markerSizes, 1));

  const markerMat = new THREE.ShaderMaterial({
    vertexShader: POINT_VERT,
    fragmentShader: POINT_FRAG,
    transparent: true,
    depthWrite: false,
  });

  group.add(new THREE.Points(markerGeom, markerMat));

  let rotation = 0;

  function resize(w: number, h: number) {
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.left = (-frustumSize * aspect) / 2;
    camera.right = (frustumSize * aspect) / 2;
    camera.top = frustumSize / 2;
    camera.bottom = -frustumSize / 2;
    camera.updateProjectionMatrix();
  }

  function update(progress: number, delta: number) {
    const t = easeInOutQuart(progress);

    // Morph outlines
    const outlineArr = outlinePosAttr.array as Float32Array;
    for (let i = 0; i < outlineCount * 3; i++) {
      outlineArr[i] = outlineLinePos[i] + (outlineSpherePos[i] - outlineLinePos[i]) * t;
    }
    outlinePosAttr.needsUpdate = true;

    // Morph markers
    const markerArr = markerPosAttr.array as Float32Array;
    for (let i = 0; i < markerCount * 3; i++) {
      markerArr[i] = markerLinePos[i] + (markerSpherePos[i] - markerLinePos[i]) * t;
    }
    markerPosAttr.needsUpdate = true;

    // Tilt grows with progress
    group.rotation.x = 0.2 * t;
    group.rotation.z = -0.08 * t;

    // Auto-rotate once globe is mostly formed
    if (t > 0.4) {
      const speed = 0.12 * Math.min(1, (t - 0.4) * 2.5);
      rotation += delta * speed;
      group.rotation.y = rotation;
    }

    renderer.render(scene, camera);
  }

  function dispose() {
    outlineGeom.dispose();
    outlineMat.dispose();
    markerGeom.dispose();
    markerMat.dispose();
    renderer.dispose();
  }

  return { resize, update, dispose };
}

// ─── React component ───
export default function GlobeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof createGlobeScene> | null>(null);
  const progressRef = useRef(0);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const [labelsVisible, setLabelsVisible] = useState(false);

  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const range = rect.height - vh;
    if (range <= 0) return;
    const p = Math.max(0, Math.min(1, -rect.top / range));
    progressRef.current = p;
    setLabelsVisible(p > 0.7);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const globe = createGlobeScene(canvasRef.current);
    sceneRef.current = globe;

    const container = canvasRef.current.parentElement!;
    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      canvasRef.current!.width = w * Math.min(window.devicePixelRatio, 2);
      canvasRef.current!.height = h * Math.min(window.devicePixelRatio, 2);
      globe.resize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    lastTimeRef.current = performance.now();
    const loop = (now: number) => {
      const delta = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;
      globe.update(progressRef.current, delta);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", handleScroll);
      globe.dispose();
    };
  }, [handleScroll]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-bg"
      style={{ height: "250vh" }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Title */}
        <div
          className="absolute top-24 left-0 right-0 text-center z-10 transition-opacity duration-700"
          style={{ opacity: labelsVisible ? 1 : 0 }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]">
            Where We&rsquo;ve Been
          </p>
        </div>

        {/* Canvas */}
        <div className="w-full h-full relative">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ background: "transparent" }}
          />
        </div>

        {/* Stats */}
        <div
          className="absolute bottom-12 md:bottom-16 left-0 right-0 px-6 z-10 transition-all duration-1000 ease-out"
          style={{
            opacity: labelsVisible ? 1 : 0,
            transform: labelsVisible ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <div className="max-w-3xl mx-auto flex justify-center gap-x-10 md:gap-x-16">
            {[
              { value: "7", label: "Continents" },
              { value: "+150", label: "Countries" },
              { value: "+75", label: "Languages" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-brand-green font-[family-name:var(--font-anzeigen)]">
                  {stat.value}
                </p>
                <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-brand-text-muted mt-1 font-[family-name:var(--font-anzeigen)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
