"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GitNode {
  pos: [number, number, number];
  color: string;
}