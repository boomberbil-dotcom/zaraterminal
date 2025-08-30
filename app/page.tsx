"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Terminal, Settings, Cpu, Activity, Power, Maximize2, Minimize2, X, Copy, Check } from "lucide-react"

export default function ZaraTerminalOS() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [activeWindow, setActiveWindow] = useState<string | null>(null)
  const [openWindows, setOpenWindows] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const [windowPositions, setWindowPositions] = useState<Record<string, { x: number; y: number }>>({
    "zara-terminal": { x: 100, y: 80 },
    settings: { x: 150, y: 120 },
  })
  const [dragging, setDragging] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [terminalInput, setTerminalInput] = useState("")
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "ZARA Language Model Terminal v2.1.0",
    "Copyright (c) 2025 ZARA Systems",
    "Neural processing unit initialized...",
    "Language model loaded successfully",
    "Ready for input processing",
  ])
  const [neuralInitializing, setNeuralInitializing] = useState(false)
  const [neuralInitialized, setNeuralInitialized] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const initializeNeuralNetwork = () => {
    setNeuralInitializing(true)
    const newHistory = [...terminalHistory]
    newHistory.push(">>> Neural network initialization started...")
    newHistory.push("Loading transformer architecture...")
    newHistory.push("Initializing attention mechanisms...")

    setTimeout(() => {
      newHistory.push("Loading pre-trained weights...")
      newHistory.push("Configuring language processing layers...")
      setTerminalHistory([...newHistory])
    }, 1000)

    setTimeout(() => {
      newHistory.push("Optimizing neural pathways...")
      newHistory.push("Calibrating response generation...")
      setTerminalHistory([...newHistory])
    }, 2000)

    setTimeout(() => {
      newHistory.push("Neural network initialization COMPLETE")
      newHistory.push("ZARA Language Model is now fully operational")
      newHistory.push("Advanced AI capabilities: ONLINE")
      setTerminalHistory([...newHistory])
      setNeuralInitializing(false)
      setNeuralInitialized(true)
    }, 3500)
  }

  const openWindow = (windowId: string) => {
    if (!openWindows.includes(windowId)) {
      setOpenWindows([...openWindows, windowId])
    }
    setActiveWindow(windowId)
  }

  const closeWindow = (windowId: string) => {
    setOpenWindows(openWindows.filter((id) => id !== windowId))
    if (activeWindow === windowId) {
      setActiveWindow(openWindows.length > 1 ? openWindows[openWindows.length - 2] : null)
    }
  }

  const minimizeWindow = (windowId: string) => {
    if (activeWindow === windowId) {
      setActiveWindow(null)
    }
  }

  const handleMouseDown = (e: React.MouseEvent, windowId: string) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setDragging(windowId)
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
    setActiveWindow(windowId)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (dragging) {
      setWindowPositions((prev) => ({
        ...prev,
        [dragging]: {
          x: Math.max(0, Math.min(window.innerWidth - 800, e.clientX - dragOffset.x)),
          y: Math.max(0, Math.min(window.innerHeight - 600, e.clientY - dragOffset.y)),
        },
      }))
    }
  }

  const handleMouseUp = () => {
    setDragging(null)
  }

  useEffect(() => {
    if (dragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [dragging, dragOffset])

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (terminalInput.trim()) {
      const newHistory = [...terminalHistory, `zara@terminal:~$ ${terminalInput}`]

      // Simple command responses
      if (terminalInput.toLowerCase() === "help") {
        newHistory.push("Available commands: help, status, clear, version, neural-init")
      } else if (terminalInput.toLowerCase() === "status") {
        newHistory.push("System Status: ONLINE | Neural Network: ACTIVE | Memory: 4.2GB/16GB")
      } else if (terminalInput.toLowerCase() === "clear") {
        setTerminalHistory(["ZARA Language Model Terminal v2.1.0"])
        setTerminalInput("")
        return
      } else if (terminalInput.toLowerCase() === "version") {
        newHistory.push("ZARA Language Model v2.1.0 - Advanced AI Processing System")
      } else if (terminalInput.toLowerCase() === "neural-init") {
        newHistory.push("Initializing neural network...")
        newHistory.push("Loading language model parameters...")
        newHistory.push("Neural network initialization complete.")
      } else {
        newHistory.push(`Command '${terminalInput}' not recognized. Type 'help' for available commands.`)
      }

      setTerminalHistory(newHistory)
      setTerminalInput("")
    }
  }

  const startBarItems = [
    { id: "zara-terminal", icon: Terminal, label: "START ZARA", color: "text-cyan-400", isSpecial: true },
    { id: "settings", icon: Settings, label: "Settings", color: "text-muted-foreground", isSpecial: false },
  ]

  const desktopIcons = [
    { id: "zara-terminal", icon: Terminal, label: "ZARA Terminal", position: { top: "10%", left: "5%" } },
  ]

  const systemStats = [
    { label: "CPU Usage", value: "23%", status: "optimal" },
    { label: "Memory", value: "4.2GB", status: "normal" },
    { label: "Network", value: "1.2GB/s", status: "high" },
    { label: "Storage", value: "67%", status: "normal" },
  ]

  const copyContract = async () => {
    try {
      await navigator.clipboard.writeText("Contract: To Be Announced")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-black">
      {/* Background Video - More Prominent */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-60">
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ai1%20website%209-ibu41STafFrlSg2OTRSPdDiWO0lPSx.mp4" type="video/mp4" />
      </video>

      {/* Lighter overlay for better contrast */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Main Content Area */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Top Status Bar */}
        <div className="flex items-center justify-between px-6 py-2 bg-black/60 backdrop-blur-md border-b border-cyan-500/30">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-sm font-mono text-cyan-100">ZARA-OS v2.1.0</span>
            </div>
            <Badge variant="outline" className="text-xs border-cyan-500/50 text-cyan-300">
              <Activity className="w-3 h-3 mr-1" />
              ACTIVE
            </Badge>
          </div>

          <div className="flex items-center">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-100 bg-transparent"
              onClick={copyContract}
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              Contract: To Be Announced
            </Button>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-sm font-mono text-cyan-200">{currentTime.toLocaleTimeString()}</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="text-xs text-cyan-300">CONNECTED</span>
            </div>
          </div>
        </div>

        {/* Desktop Area with Icons */}
        <div className="flex-1 relative">
          {/* Desktop Icons */}
          {desktopIcons.map((icon) => (
            <div
              key={icon.id}
              className="absolute cursor-pointer group"
              style={{ top: icon.position.top, left: icon.position.left }}
              onDoubleClick={() => openWindow(icon.id)}
            >
              <div className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/10 transition-colors">
                <div className="p-3 rounded-lg bg-black/40 backdrop-blur-sm border border-cyan-500/30 group-hover:border-cyan-400/50 transition-colors">
                  <icon.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <span className="text-xs text-cyan-100 font-mono text-center max-w-20 leading-tight">{icon.label}</span>
              </div>
            </div>
          ))}

          {/* ZARA Terminal Window */}
          {openWindows.includes("zara-terminal") && (
            <div
              className={`absolute bg-black/90 backdrop-blur-md border border-cyan-500/50 rounded-lg shadow-2xl ${
                activeWindow === "zara-terminal" ? "z-20" : "z-10"
              }`}
              style={{
                left: windowPositions["zara-terminal"].x,
                top: windowPositions["zara-terminal"].y,
                width: "80vw",
                height: "70vh",
                maxWidth: "1200px",
                maxHeight: "800px",
              }}
              onClick={() => setActiveWindow("zara-terminal")}
            >
              {/* Window Title Bar */}
              <div
                className="flex items-center justify-between p-3 bg-black/60 border-b border-cyan-500/30 rounded-t-lg cursor-move"
                onMouseDown={(e) => handleMouseDown(e, "zara-terminal")}
              >
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div
                      className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-400"
                      onClick={(e) => {
                        e.stopPropagation()
                        closeWindow("zara-terminal")
                      }}
                    />
                    <div
                      className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer hover:bg-yellow-400"
                      onClick={(e) => {
                        e.stopPropagation()
                        minimizeWindow("zara-terminal")
                      }}
                    />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-mono text-cyan-100">ZARA Language Model Terminal</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="w-6 h-6 p-0 text-cyan-400 hover:bg-cyan-500/20">
                    
                  </Button>
                  <Button size="sm" variant="ghost" className="w-6 h-6 p-0 text-cyan-400 hover:bg-cyan-500/20">
                    
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-6 h-6 p-0 text-cyan-400 hover:bg-cyan-500/20"
                    onClick={(e) => {
                      e.stopPropagation()
                      closeWindow("zara-terminal")
                    }}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              {/* Window Content */}
              <div className="flex h-full">
                {/* Left Panel - System Overview */}
                <div className="w-1/3 p-4 space-y-4 border-r border-cyan-500/30">
                  <Card className="p-4 bg-black/60 backdrop-blur-sm border-cyan-500/30">
                    <div className="flex items-center gap-3 mb-3">
                      <Terminal className="w-4 h-4 text-cyan-400" />
                      <h3 className="text-sm font-semibold text-cyan-100">Neural Interface</h3>
                    </div>
                    <p className="text-xs text-cyan-300/80 mb-3">
                      Advanced AI processing ready for language computation.
                    </p>
                    <Button
                      className={`w-full text-xs transition-all duration-300 ${
                        neuralInitialized
                          ? "bg-green-600 hover:bg-green-500 text-white"
                          : neuralInitializing
                            ? "bg-yellow-600 hover:bg-yellow-500 text-white animate-pulse"
                            : "bg-cyan-600 hover:bg-cyan-500 text-white"
                      }`}
                      onClick={initializeNeuralNetwork}
                      disabled={neuralInitializing}
                    >
                      {neuralInitialized
                        ? "Neural Network Active"
                        : neuralInitializing
                          ? "Initializing..."
                          : "Initialize Neural Network"}
                    </Button>
                  </Card>

                  <Card className="p-4 bg-black/60 backdrop-blur-sm border-cyan-500/30">
                    <h4 className="text-xs font-semibold text-cyan-100 mb-3 flex items-center gap-2">
                      <Activity className="w-3 h-3 text-cyan-400" />
                      System Status
                    </h4>
                    <div className="space-y-2">
                      {systemStats.map((stat, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-xs text-cyan-300/70">{stat.label}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-cyan-200">{stat.value}</span>
                            <div
                              className={`w-1.5 h-1.5 rounded-full ${
                                stat.status === "optimal"
                                  ? "bg-cyan-400"
                                  : stat.status === "high"
                                    ? "bg-pink-400"
                                    : "bg-cyan-600"
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>

                {/* Right Panel - Terminal */}
                <div className="flex-1 p-4 flex flex-col">
                  <div className="flex-1 bg-black/80 rounded-lg p-4 font-mono text-sm border border-cyan-500/20 overflow-y-auto">
                    <div className="space-y-1 text-cyan-100">
                      {terminalHistory.map((line, index) => (
                        <div
                          key={index}
                          className={
                            line.includes("zara@terminal")
                              ? "text-cyan-400"
                              : line.includes("Copyright") || line.includes("Neural") || line.includes("Ready")
                                ? "text-cyan-600"
                                : line.includes("loaded successfully")
                                  ? "text-pink-400"
                                  : "text-cyan-300"
                          }
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleTerminalSubmit} className="mt-2">
                    <div className="flex items-center gap-2 bg-black/80 rounded p-2 border border-cyan-500/20">
                      <span className="text-cyan-400 font-mono text-sm">zara@terminal:~$</span>
                      <input
                        type="text"
                        value={terminalInput}
                        onChange={(e) => setTerminalInput(e.target.value)}
                        className="flex-1 bg-transparent text-cyan-300 font-mono text-sm outline-none"
                        placeholder="Type 'help' for commands..."
                        autoFocus
                      />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {openWindows.includes("settings") && (
            <div
              className={`absolute bg-black/90 backdrop-blur-md border border-cyan-500/50 rounded-lg shadow-2xl ${
                activeWindow === "settings" ? "z-20" : "z-10"
              }`}
              style={{
                left: windowPositions["settings"].x,
                top: windowPositions["settings"].y,
                width: "85vw",
                height: "75vh",
                maxWidth: "1400px",
                maxHeight: "900px",
              }}
              onClick={() => setActiveWindow("settings")}
            >
              {/* Window Title Bar */}
              <div
                className="flex items-center justify-between p-3 bg-black/60 border-b border-cyan-500/30 rounded-t-lg cursor-move"
                onMouseDown={(e) => handleMouseDown(e, "settings")}
              >
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div
                      className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-400"
                      onClick={(e) => {
                        e.stopPropagation()
                        closeWindow("settings")
                      }}
                    />
                    <div
                      className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer hover:bg-yellow-400"
                      onClick={(e) => {
                        e.stopPropagation()
                        minimizeWindow("settings")
                      }}
                    />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <Settings className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-mono text-cyan-100">ZARA Language Model Configuration</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="w-6 h-6 p-0 text-cyan-400 hover:bg-cyan-500/20">
                    <Minimize2 className="w-3 h-3" />
                  </Button>
                  <Button size="sm" variant="ghost" className="w-6 h-6 p-0 text-cyan-400 hover:bg-cyan-500/20">
                    <Maximize2 className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-6 h-6 p-0 text-cyan-400 hover:bg-cyan-500/20"
                    onClick={(e) => {
                      e.stopPropagation()
                      closeWindow("settings")
                    }}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              {/* Settings Content */}
              <div className="p-6 h-full overflow-y-auto">
                <div className="grid grid-cols-2 gap-6">
                  {/* Model Configuration */}
                  <Card className="p-4 bg-black/60 backdrop-blur-sm border-cyan-500/30">
                    <h3 className="text-sm font-semibold text-cyan-100 mb-4 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-cyan-400" />
                      Model Configuration
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-xs text-cyan-300">Temperature</Label>
                        <Slider defaultValue={[0.7]} max={2} min={0} step={0.1} className="mt-2" />
                        <div className="text-xs text-cyan-400 mt-1">0.7 (Balanced creativity)</div>
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Max Tokens</Label>
                        <Input defaultValue="2048" className="mt-1 bg-black/40 border-cyan-500/30 text-cyan-100" />
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Top-p (Nucleus Sampling)</Label>
                        <Slider defaultValue={[0.9]} max={1} min={0} step={0.05} className="mt-2" />
                        <div className="text-xs text-cyan-400 mt-1">0.9 (High diversity)</div>
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Frequency Penalty</Label>
                        <Slider defaultValue={[0.0]} max={2} min={-2} step={0.1} className="mt-2" />
                        <div className="text-xs text-cyan-400 mt-1">0.0 (No penalty)</div>
                      </div>
                    </div>
                  </Card>

                  {/* Neural Network Settings */}
                  <Card className="p-4 bg-black/60 backdrop-blur-sm border-cyan-500/30">
                    <h3 className="text-sm font-semibold text-cyan-100 mb-4 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-cyan-400" />
                      Neural Network
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs text-cyan-300">Attention Mechanism</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-xs text-cyan-300">Multi-Head Attention</Label>
                        <Switch defaultChecked />
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Hidden Layers</Label>
                        <Input defaultValue="48" className="mt-1 bg-black/40 border-cyan-500/30 text-cyan-100" />
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Attention Heads</Label>
                        <Input defaultValue="64" className="mt-1 bg-black/40 border-cyan-500/30 text-cyan-100" />
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Context Window</Label>
                        <Input defaultValue="32768" className="mt-1 bg-black/40 border-cyan-500/30 text-cyan-100" />
                      </div>
                    </div>
                  </Card>

                  {/* Training Parameters */}
                  <Card className="p-4 bg-black/60 backdrop-blur-sm border-cyan-500/30">
                    <h3 className="text-sm font-semibold text-cyan-100 mb-4">Training Parameters</h3>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-xs text-cyan-300">Learning Rate</Label>
                        <Input defaultValue="1e-4" className="mt-1 bg-black/40 border-cyan-500/30 text-cyan-100" />
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Batch Size</Label>
                        <Slider defaultValue={[32]} max={128} min={1} step={1} className="mt-2" />
                        <div className="text-xs text-cyan-400 mt-1">32 samples</div>
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Gradient Clipping</Label>
                        <Slider defaultValue={[1.0]} max={5} min={0} step={0.1} className="mt-2" />
                        <div className="text-xs text-cyan-400 mt-1">1.0 threshold</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-xs text-cyan-300">Dropout</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </Card>

                  {/* System Prompts */}
                  <Card className="p-4 bg-black/60 backdrop-blur-sm border-cyan-500/30">
                    <h3 className="text-sm font-semibold text-cyan-100 mb-4">System Prompts</h3>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-xs text-cyan-300">Base System Prompt</Label>
                        <Textarea
                          defaultValue="You are ZARA, an advanced AI language model designed for sophisticated reasoning and analysis."
                          className="mt-1 bg-black/40 border-cyan-500/30 text-cyan-100 text-xs"
                          rows={3}
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-cyan-300">Safety Guidelines</Label>
                        <Textarea
                          defaultValue="Always prioritize user safety and provide helpful, harmless, and honest responses."
                          className="mt-1 bg-black/40 border-cyan-500/30 text-cyan-100 text-xs"
                          rows={2}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-xs text-cyan-300">Content Filtering</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-cyan-500/30">
                  <Button
                    variant="outline"
                    className="border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/20 bg-transparent"
                  >
                    Reset to Defaults
                  </Button>
                  <Button className="bg-cyan-600 hover:bg-cyan-500 text-white">Apply Configuration</Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Neon Title Block */}
        <div className="px-6 py-4">
          <div className="text-center">
            <div
              className="font-bold font-mono text-cyan-400 mb-1 tracking-wider text-9xl"
              style={{
                textShadow: "0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff, 0 0 40px #00ffff",
                filter: "drop-shadow(0 0 5px #00ffff)",
              }}
            >
              $ZARA
            </div>
            <div
              className="font-mono text-cyan-300/80 tracking-widest text-3xl"
              style={{
                textShadow: "0 0 5px #00ffff, 0 0 10px #00ffff",
              }}
            >
              ZARA LANGUAGE MODEL
            </div>
          </div>
        </div>

        {/* Bottom Start Bar */}
        <div className="bg-black/70 backdrop-blur-md border-t border-cyan-500/30 px-6 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {startBarItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  className={`flex items-center gap-2 px-3 py-2 transition-all duration-300 ${
                    item.isSpecial
                      ? `hover:bg-cyan-500/30 text-cyan-400 hover:text-cyan-100 border border-cyan-500/50 ${
                          openWindows.includes(item.id) ? "bg-cyan-500/40 shadow-lg" : "bg-cyan-500/20"
                        }`
                      : `hover:bg-cyan-500/20 text-cyan-300 hover:text-cyan-100 ${
                          openWindows.includes(item.id) ? "bg-cyan-500/30" : ""
                        }`
                  }`}
                  style={
                    item.isSpecial
                      ? {
                          textShadow: "0 0 5px #00ffff, 0 0 10px #00ffff",
                          boxShadow: openWindows.includes(item.id)
                            ? "0 0 10px rgba(0, 255, 255, 0.3)"
                            : "0 0 5px rgba(0, 255, 255, 0.2)",
                        }
                      : {}
                  }
                  onClick={() => openWindow(item.id)}
                >
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span className="text-xs font-semibold">{item.label}</span>
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-cyan-400">
                <Power className="w-3 h-3" />
                <span>System Online</span>
              </div>
              <div className="text-xs font-mono text-cyan-200">{currentTime.toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
