"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DistroCardProps {
  position: [number, number, number];
  color: string;
  label: string;
  index: number;
}