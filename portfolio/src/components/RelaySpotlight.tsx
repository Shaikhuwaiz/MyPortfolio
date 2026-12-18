import { useCallback, useEffect, useRef, useState } from 'react'
import AgentRelay from './AgentRelay'
import type { RelayAgent } from './AgentRelay'
import { GeminiIcon, HuggingFaceIcon, OpenAIIcon, QwenIcon } from './BrandIcons'

/** Length of the routing pulse — slower so the impulse visibly travels to the card. */
const RELAY_PULSE_MS = 1400
/** Moment the impulse reaches the card (AgentRelay delays arrival by 0.5 * duration). */
const RELAY_ARRIVAL_MS = Math.round(RELAY_PULSE_MS * 0.5)
/** AgentRelay's arrival bounce finishes at 0.5 * duration + 0.63 * duration. */
const RELAY_STEP_MS = Math.ceil(RELAY_PULSE_MS * 1.13)

/** Continuous auto-relay loop order. Extend or reorder this array to change the route. */
const AUTO_SEQUENCE = ['qwen', 'openai', 'gemini'] as const

const RELAY_AGENTS: RelayAgent[] = [
  { id: 'qwen', name: 'Qwen', task: 'UI grounding & SFT', color: '#8b5cf6', icon: <QwenIcon /> },
  { id: 'openai', name: 'OpenAI', task: 'Reasoning & APIs', color: '#10a37f', icon: <OpenAIIcon /> },
  { id: 'gemini', name: 'Gemini', task: 'Multimodal & LLM', color: '#4285f4', icon: <GeminiIcon /> },
]

export function RelaySpotlight() {
  const [activeId, setActiveId] = useState<string>(AUTO_SEQUENCE[0])
  const [litId, setLitId] = useState<string>('')
  const stepRef = useRef(0)
  const timerRef = useRef<number | undefined>(undefined)
  const litTimerRef = useRef<number | undefined>(undefined)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current)
      timerRef.current = undefined
    }
  }, [])

  // Continuous relay: one timer at a time, re-armed after every selection/pulse.
  useEffect(() => {
    clearTimer()
    timerRef.current = window.setTimeout(() => {
      timerRef.current = undefined
      const nextIndex = (stepRef.current + 1) % AUTO_SEQUENCE.length
      stepRef.current = nextIndex
      setActiveId(AUTO_SEQUENCE[nextIndex])
    }, RELAY_STEP_MS)
    return clearTimer
  }, [activeId, clearTimer])

  // The node only lights up once the impulse actually arrives at it.
  useEffect(() => {
    if (litTimerRef.current !== undefined) {
      window.clearTimeout(litTimerRef.current)
    }
    litTimerRef.current = window.setTimeout(() => {
      litTimerRef.current = undefined
      setLitId(activeId)
    }, RELAY_ARRIVAL_MS)
    return () => {
      if (litTimerRef.current !== undefined) {
        window.clearTimeout(litTimerRef.current)
        litTimerRef.current = undefined
      }
    }
  }, [activeId])

  // Manual clicks select immediately and continue the loop from the clicked node.
  const handleChange = useCallback((id: string) => {
    const index = (AUTO_SEQUENCE as readonly string[]).indexOf(id)
    if (index >= 0) stepRef.current = index
    setActiveId(id)
  }, [])

  const activeAgent = RELAY_AGENTS.find((agent) => agent.id === activeId) ?? RELAY_AGENTS[0]

  return (
    <div className="relay-panel reveal">
      <div className="relay-head">
        <p className="relay-eyebrow">AGENT RELAY · LIVE HANDOFF</p>
        <span className="relay-mode is-auto">AUTO</span>
      </div>
      <div className="relay-stage">
        <AgentRelay
          agents={RELAY_AGENTS}
          value={activeId}
          litValue={litId}
          onChange={handleChange}
          label="Hugging Face"
          sourceIcon={<HuggingFaceIcon />}
          width={356}
          spacing={10}
          duration={RELAY_PULSE_MS}
          showTasks
          colored
        />
      </div>
      <div className="relay-footer">
        <p className="relay-status" aria-live="polite">
          Routing to <strong>{activeAgent.name}</strong> · {activeAgent.task}
        </p>
      </div>
    </div>
  )
}
