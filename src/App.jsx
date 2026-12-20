import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const TRAINING = {
  hyrox: {
    tag: 'Hybrid Race',
    name: 'HYROX',
    headline: 'Build the engine for the race floor.',
    description:
      'HYROX blends 8 x 1km runs with 8 functional stations. Training needs to develop running economy under fatigue, sled strength, and repeatable pacing.',
    stats: [
      { label: 'Race format', value: '8K run + 8 stations' },
      { label: 'Focus', value: 'Hybrid endurance' },
      { label: 'Weekly sessions', value: '5-6' },
    ],
    weekly: [
      { day: 'Mon', title: 'Engine Run', detail: '45-60 min easy Zone 2 run + mobility.' },
      { day: 'Tue', title: 'Strength + Stations', detail: 'Squat/deadlift + sled push/pull practice.' },
      { day: 'Wed', title: 'Intervals', detail: '6-8 x 800m at race pace, 90s rest.' },
      { day: 'Thu', title: 'Functional Capacity', detail: 'Wall balls, lunges, carries, rowing EMOM.' },
      { day: 'Fri', title: 'Threshold Run', detail: '25-35 min comfortably hard + core.' },
      { day: 'Sat', title: 'Race Simulation', detail: 'Run + station bricks at controlled effort.' },
      { day: 'Sun', title: 'Recover', detail: 'Walk, stretch, sleep. Adaptation happens here.' },
    ],
    tips: ['Practice compromised running after sleds.', 'Fuel carbs before hard sessions.', 'Keep 80% of runs easy.'],
  },
  ironman: {
    tag: 'Triathlon',
    name: 'Ironman 70.3 / 140.6',
    headline: 'Endure longer. Finish stronger.',
    description:
      'Ironman training is about aerobic volume, discipline, and smart fueling. Consistency across swim, bike, and run beats heroic single sessions.',
    stats: [
      { label: 'Disciplines', value: 'Swim / Bike / Run' },
      { label: 'Focus', value: 'Aerobic durability' },
      { label: 'Weekly sessions', value: '7-10' },
    ],
    weekly: [
      { day: 'Mon', title: 'Swim Technique', detail: 'Drills + easy aerobic pull/kick sets.' },
      { day: 'Tue', title: 'Bike Intervals', detail: '4 x 8 min at threshold, easy spin between.' },
      { day: 'Wed', title: 'Brick', detail: '45 min bike + 20 min transition run.' },
      { day: 'Thu', title: 'Long Swim', detail: 'Continuous endurance swim, steady effort.' },
      { day: 'Fri', title: 'Easy Run', detail: '30-45 min Zone 2 + strides.' },
      { day: 'Sat', title: 'Long Bike', detail: '2-4 hrs steady, practice race nutrition.' },
      { day: 'Sun', title: 'Long Run', detail: '60-120 min easy, negative split finish.' },
    ],
    tips: ['Practice your gut: train with race nutrition.', 'Most work should feel easy.', 'Respect recovery weeks every 4th week.'],
  },
  marathon: {
    tag: 'Endurance Run',
    name: 'Marathon',
    headline: 'Turn miles into a confident finish.',
    description:
      'A good marathon block builds aerobic base, then layers pace work and long-run resilience. The goal is to arrive at the start line healthy.',
    stats: [
      { label: 'Race distance', value: '42.2 km' },
      { label: 'Focus', value: 'Pace + endurance' },
      { label: 'Weekly sessions', value: '4-6' },
    ],
    weekly: [
      { day: 'Mon', title: 'Recovery', detail: 'Rest or gentle walk/yoga.' },
      { day: 'Tue', title: 'Speed', detail: 'Intervals: 5 x 1km at 10K pace.' },
      { day: 'Wed', title: 'Easy Run', detail: '40-60 min conversational pace.' },
      { day: 'Thu', title: 'Tempo', detail: '20-30 min at marathon/threshold pace.' },
      { day: 'Fri', title: 'Rest / Mobility', detail: 'Hips, calves, ankles. Light core.' },
      { day: 'Sat', title: 'Long Run', detail: '90-180 min easy, fuel every 30-40 min.' },
      { day: 'Sun', title: 'Shakeout', detail: '20-30 min very easy + stretching.' },
    ],
    tips: ['Long run pace should feel relaxed.', 'Increase weekly volume by ~10%.', 'Sleep is your best performance enhancer.'],
  },
  strength: {
    tag: 'Strength & Conditioning',
    name: 'Strength + Athletic',
    headline: 'Strong body. Capable engine.',
    description:
      'For general athleticism: lift for strength, condition for heart health, move well daily. Perfect if you want to look, feel, and perform better.',
    stats: [
      { label: 'Style', value: 'Lift + condition' },
      { label: 'Focus', value: 'Strength & fitness' },
      { label: 'Weekly sessions', value: '4-5' },
    ],
    weekly: [
      { day: 'Mon', title: 'Lower Strength', detail: 'Squat, hinge, lunge, calf raises.' },
      { day: 'Tue', title: 'Zone 2 Cardio', detail: '35-50 min bike/jog at easy pace.' },
      { day: 'Wed', title: 'Upper Strength', detail: 'Press, row, pull-up, carry work.' },
      { day: 'Thu', title: 'Conditioning', detail: 'Circuits: kettlebell, rower, burpees (short).' },
      { day: 'Fri', title: 'Full Body', detail: 'Compound lifts + accessories.' },
      { day: 'Sat', title: 'Active Play', detail: 'Hike, sport, swim, or long walk.' },
      { day: 'Sun', title: 'Recover', detail: 'Mobility and full rest.' },
    ],
    tips: ['Progress weights slowly but consistently.', 'Protein at every meal supports recovery.', 'Walk daily - steps count.'],
  },
}

const MEALS = [
  {
    name: 'Performance Breakfast',
    kcal: 520,
    tag: 'High energy',
    color: 'lime',
    items: ['Oats with banana & berries', 'Greek yogurt', 'Honey + chia seeds'],
    macros: { p: 28, c: 72, f: 14 },
  },
  {
    name: 'Lean Power Lunch',
    kcal: 640,
    tag: 'Balanced',
    color: 'teal',
    items: ['Grilled chicken or tofu', 'Brown rice / quinoa', 'Mixed greens & olive oil'],
    macros: { p: 42, c: 65, f: 20 },
  },
  {
    name: 'Recovery Dinner',
    kcal: 590,
    tag: 'Muscle repair',
    color: 'coral',
    items: ['Salmon or lentils', 'Sweet potato', 'Roasted vegetables'],
    macros: { p: 38, c: 55, f: 22 },
  },
]

const NUTRITION_TIPS = [
  { icon: '01', title: 'Protein anchor', text: 'Aim for 1.6-2.2g protein per kg body weight to support training and recovery.' },
  { icon: '02', title: 'Carbs fuel work', text: 'Eat more carbs around hard sessions. They power performance, not just calories.' },
  { icon: '03', title: 'Hydrate with intent', text: 'Start the day with water. For long/hot sessions, add electrolytes and sodium.' },
  { icon: '04', title: 'Color on the plate', text: 'Fruits and vegetables bring micronutrients that keep your system resilient.' },
]

function formatNumber(n) {
  return Number(n).toLocaleString('en-US')
}

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n))
}

function useReveal(deps = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.is-visible)'))
    if (els.length === 0) return
    const show = (el) => el.classList.add('is-visible')
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      els.forEach(show)
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target)
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

function CountUp({ end, duration = 1200, prefix = '', suffix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const run = () => {
      if (started.current) return
      started.current = true
      if (reduce) {
        setVal(end)
        return
      }
      const start = performance.now()
      const from = 0
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setVal(Math.round(from + (end - from) * eased))
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }

    if (!('IntersectionObserver' in window)) {
      run()
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run()
          obs.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [end, duration])

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  )
}

function App() {
  // Steps / daily tracker
  const [steps, setSteps] = useState(0)
  const [stepInput, setStepInput] = useState('')
  const [stepGoal, setStepGoal] = useState(10000)
  const [goalInput, setGoalInput] = useState('10000')
  const [water, setWater] = useState(5)
  const [activeMin, setActiveMin] = useState(42)
  const [isTracking, setIsTracking] = useState(false)
  const [trackingStatus, setTrackingStatus] = useState('idle') // idle | starting | tracking | unsupported | denied | error
  const [trackingNote, setTrackingNote] = useState('Uses your device motion sensor to count steps in real time (works best on a phone).')
  const [liveSteps, setLiveSteps] = useState(0)
  const lastStepAtRef = useRef(0)
  const lastPeakAtRef = useRef(0)
  const gravityRef = useRef(0)
  const peakRef = useRef(0)
  const valleyRef = useRef(0)
  const armedRef = useRef(true)
  const motionHandlerRef = useRef(null)

  const safeGoal = Math.max(1, Number(stepGoal) || 10000)
  const stepPct = clamp((steps / safeGoal) * 100, 0, 100)
  const caloriesBurned = Math.round(steps * 0.04 + activeMin * 7)
  const distanceKm = (steps * 0.00076).toFixed(2)

  const addSteps = (amount) => setSteps((s) => Math.max(0, s + amount))
  const handleAddCustomSteps = (e) => {
    e.preventDefault()
    const val = parseInt(stepInput, 10)
    if (!Number.isNaN(val) && val !== 0) {
      addSteps(val)
      setStepInput('')
    }
  }

  const handleSetGoal = (e) => {
    e.preventDefault()
    const val = parseInt(goalInput, 10)
    if (!Number.isNaN(val) && val > 0) {
      setStepGoal(val)
      setGoalInput(String(val))
    }
  }

  const stopTracking = () => {
    if (motionHandlerRef.current) {
      window.removeEventListener('devicemotion', motionHandlerRef.current)
      motionHandlerRef.current = null
    }
    setIsTracking(false)
    setTrackingStatus((s) => (s === 'tracking' || s === 'starting' ? 'idle' : s))
    setTrackingNote((n) => (n && n.toLowerCase().includes('counting') ? 'Live tracking paused.' : n))
  }

  const startTracking = async () => {
    if (typeof window === 'undefined' || typeof window.DeviceMotionEvent === 'undefined') {
      setTrackingStatus('unsupported')
      setTrackingNote('Live step tracking is not supported on this device/browser. You can still add steps manually.')
      return
    }
    try {
      setTrackingStatus('starting')
      setTrackingNote('Requesting motion sensor access...')
      // iOS requires an explicit permission request from a user gesture.
      if (typeof DeviceMotionEvent.requestPermission === 'function') {
        const res = await DeviceMotionEvent.requestPermission()
        if (res !== 'granted') {
          setTrackingStatus('denied')
          setTrackingNote('Motion permission was denied. Allow motion access to count steps live, or add steps manually.')
          return
        }
      }

      gravityRef.current = 0
      peakRef.current = 0
      valleyRef.current = 0
      armedRef.current = true
      lastStepAtRef.current = 0
      lastPeakAtRef.current = 0

      const onMotion = (event) => {
        const acc = event.accelerationIncludingGravity || event.acceleration
        if (!acc) return
        const x = acc.x || 0
        const y = acc.y || 0
        const z = acc.z || 0
        const mag = Math.sqrt(x * x + y * y + z * z)
        if (!Number.isFinite(mag) || mag === 0) return

        // Low-pass filter to estimate gravity; use the remainder as movement signal.
        const gPrev = gravityRef.current || mag
        const g = gPrev * 0.9 + mag * 0.1
        gravityRef.current = g
        const v = mag - g // dynamic acceleration

        // Track local peak/valley for a simple step threshold.
        if (v > peakRef.current) peakRef.current = v
        if (v < valleyRef.current) valleyRef.current = v

        const now = Date.now()
        // Step detection: a strong upward peak followed by a downward dip, with a debounce.
        // Thresholds are tuned to be conservative to avoid false counts.
        const peakThreshold = 1.1
        const valleyThreshold = -0.6
        const minStepInterval = 350 // ms
        const maxStepInterval = 2000

        if (armedRef.current && peakRef.current > peakThreshold && v < 0) {
          // peak passed
          armedRef.current = false
          lastPeakAtRef.current = now
        }

        if (!armedRef.current && valleyRef.current < valleyThreshold) {
          const sinceLast = now - lastStepAtRef.current
          const sincePeak = now - lastPeakAtRef.current
          if (sinceLast > minStepInterval && sincePeak < maxStepInterval) {
            lastStepAtRef.current = now
            setSteps((s) => s + 1)
            setLiveSteps((n) => n + 1)
          }
          // reset for next step
          armedRef.current = true
          peakRef.current = 0
          valleyRef.current = 0
        }

        // decay peaks slowly to adapt
        peakRef.current *= 0.98
        valleyRef.current *= 0.98
      }

      motionHandlerRef.current = onMotion
      window.addEventListener('devicemotion', onMotion, { passive: true })
      setIsTracking(true)
      setTrackingStatus('tracking')
      setTrackingNote('Live tracking is on. Walk with your phone to count steps.')
    } catch (err) {
      setTrackingStatus('error')
      setTrackingNote('Could not start motion tracking. You can still add steps manually.')
    }
  }

  const toggleTracking = () => {
    if (isTracking) stopTracking()
    else startTracking()
  }

  const resetLiveSteps = () => setLiveSteps(0)

  useEffect(() => {
    return () => {
      if (motionHandlerRef.current) {
        window.removeEventListener('devicemotion', motionHandlerRef.current)
      }
    }
  }, [])

  // Calculator
  const [calcTab, setCalcTab] = useState('bmi')
  const [sex, setSex] = useState('male')
  const [age, setAge] = useState(28)
  const [height, setHeight] = useState(175)
  const [weight, setWeight] = useState(72)
  const [activity, setActivity] = useState('1.55')
  const [goal, setGoal] = useState('maintain')

  const calc = useMemo(() => {
    const hM = Number(height) / 100
    const w = Number(weight)
    const a = Number(age)
    const bmi = hM > 0 ? w / (hM * hM) : 0
    let bmiLabel = '—'
    if (bmi > 0) {
      if (bmi < 18.5) bmiLabel = 'Underweight'
      else if (bmi < 25) bmiLabel = 'Healthy range'
      else if (bmi < 30) bmiLabel = 'Overweight'
      else bmiLabel = 'Obese range'
    }
    // Mifflin-St Jeor
    const bmr = 10 * w + 6.25 * Number(height) - 5 * a + (sex === 'male' ? 5 : -161)
    const tdee = bmr * Number(activity)
    let target = tdee
    if (goal === 'lose') target = tdee - 400
    if (goal === 'gain') target = tdee + 300
    const protein = Math.round(w * 1.8)
    const fats = Math.round((target * 0.28) / 9)
    const carbs = Math.round((target - protein * 4 - fats * 9) / 4)
    // pace: pace to finish 5k based on rough fitness (very rough estimate using BMI/age not reliable, so give a generic calc)
    return {
      bmi: bmi > 0 ? bmi.toFixed(1) : '—',
      bmiLabel,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      target: Math.round(target),
      protein,
      carbs,
      fats,
    }
  }, [sex, age, height, weight, activity, goal])

  // Pace calculator
  const [paceDistance, setPaceDistance] = useState('10')
  const [paceHours, setPaceHours] = useState('0')
  const [paceMinutes, setPaceMinutes] = useState('55')
  const [paceSeconds, setPaceSeconds] = useState('0')
  const pace = useMemo(() => {
    const dist = parseFloat(paceDistance)
    const totalSec = (parseInt(paceHours || '0', 10) * 3600) + (parseInt(paceMinutes || '0', 10) * 60) + parseInt(paceSeconds || '0', 10)
    if (!dist || dist <= 0 || !totalSec || totalSec <= 0) return { perKm: '—', perMile: '—', speed: '—' }
    const secPerKm = totalSec / dist
    const secPerMile = secPerKm * 1.60934
    const fmt = (s) => {
      const m = Math.floor(s / 60)
      const sec = Math.round(s % 60)
      return `${m}:${String(sec).padStart(2, '0')}`
    }
    const speed = (dist / (totalSec / 3600)).toFixed(2)
    return { perKm: fmt(secPerKm), perMile: fmt(secPerMile), speed }
  }, [paceDistance, paceHours, paceMinutes, paceSeconds])

  // Training tab
  const [sport, setSport] = useState('hyrox')
  const activePlan = TRAINING[sport]

  // Meal preference
  const [diet, setDiet] = useState('balanced')
  const dietNote = {
    balanced: 'A balanced plate: quality carbs, lean protein, healthy fats, and plenty of plants.',
    vegetarian: 'Vegetarian focus: build protein from eggs, dairy, legumes, tofu, tempeh, and quinoa.',
    vegan: 'Vegan focus: combine legumes, soy, grains, nuts, and seeds to hit protein and micronutrients.',
    highprotein: 'High-protein focus: prioritize protein at each meal and time carbs around training.',
  }[diet]

  const ringRadius = 54
  const ringCirc = 2 * Math.PI * ringRadius
  const ringOffset = ringCirc - (stepPct / 100) * ringCirc

  useReveal([sport, calcTab])

  return (
    <div className="app">
      {/* NAV */}
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#top" aria-label="PulseFit home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path d="M3 12h3l2-5 4 10 2-5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="brand-name">PULSE<span className="brand-accent">FIT</span></span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#tracker">Tracker</a>
            <a href="#calculators">Calculators</a>
            <a href="#training">Training</a>
            <a href="#nutrition">Nutrition</a>
          </nav>
          <a className="btn btn-primary btn-sm nav-cta" href="#calculators">Start tracking</a>
        </div>
      </header>
      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-glow hero-glow-a" aria-hidden="true"></div>
          <div className="hero-glow hero-glow-b" aria-hidden="true"></div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="section-label">
                <span>Your daily performance hub</span>
              </p>
              <h1 className="hero-title">
                TRAIN WITH
                <span className="hero-title-line">PURPOSE.</span>
              </h1>
              <p className="hero-lead">
                Track your steps, calculate what your body needs, and follow sport-ready
                training plans for HYROX, Ironman and more &mdash; with nutrition that actually
                supports the work.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#tracker">
                  <span>Track today</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                </a>
                <a className="btn btn-ghost" href="#training">Explore plans</a>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="hero-stat-value"><CountUp end={4} /></span>
                  <span className="hero-stat-label">Sport plans</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-value"><CountUp end={3} /></span>
                  <span className="hero-stat-label">Built-in calculators</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-value"><CountUp end={1} /></span>
                  <span className="hero-stat-label">Place for your goals</span>
                </div>
              </div>
            </div>

            <div className="hero-panel" aria-label="Daily snapshot preview">
              <div className="panel-card panel-card-main">
                <div className="panel-top">
                  <div>
                    <p className="panel-eyebrow">Today's snapshot</p>
                    <p className="panel-date">Live tracker</p>
                  </div>
                  <span className={`panel-badge ${steps >= safeGoal ? 'done' : ''}`}>{steps >= safeGoal ? 'Goal reached' : 'On track'}</span>
                </div>
                <div className="panel-ring-wrap">
                  <svg className="panel-ring" viewBox="0 0 120 120" aria-hidden="true">
                    <circle cx="60" cy="60" r="54" className="ring-track" />
                    <circle cx="60" cy="60" r="54" className="ring-fill" style={{ strokeDasharray: ringCirc, strokeDashoffset: ringOffset }} />
                  </svg>
                  <div className="panel-ring-inner">
                    <span className="panel-ring-value">{Math.round(stepPct)}%</span>
                    <span className="panel-ring-label">of goal</span>
                  </div>
                </div>
                <div className="panel-metrics">
                  <div className="panel-metric">
                    <span className="panel-metric-value">{formatNumber(steps)}</span>
                    <span className="panel-metric-label">Steps</span>
                  </div>
                  <div className="panel-metric">
                    <span className="panel-metric-value">{caloriesBurned}</span>
                    <span className="panel-metric-label">Kcal burned</span>
                  </div>
                  <div className="panel-metric">
                    <span className="panel-metric-value">{activeMin}</span>
                    <span className="panel-metric-label">Active min</span>
                  </div>
                </div>
              </div>
              <div className="panel-card panel-card-note">
                <span className="note-dot" aria-hidden="true"></span>
                <div>
                  <p className="note-title">Consistency beats intensity.</p>
                  <p className="note-text">Small daily wins compound into race-day results.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* TRACKER */}
        <section className="section section-tracker" id="tracker">
          <div className="container">
            <div className="section-head section-head-row">
              <div>
                <p className="section-label"><span>Daily tracker</span></p>
                <h2 className="section-title">YOUR DAY, <span className="accent">IN MOTION.</span></h2>
                <p className="section-desc">Log your movement and habits. The numbers update instantly so you always know where you stand.</p>
              </div>
              <div className="tracker-date">
                <span className="tracker-date-label">Goal</span>
                <span className="tracker-date-value">{formatNumber(safeGoal)} steps</span>
              </div>
            </div>

            <div className="tracker-grid">
              <div className={`card tracker-main reveal ${isTracking ? 'tracking-active' : ''}`}>
                <div className="tracker-main-top">
                  <div>
                    <p className="card-label">Step counter</p>
                    <div className="step-count">
                      <span className="step-count-value">{formatNumber(steps)}</span>
                      <span className="step-count-unit">steps</span>
                    </div>
                  </div>
                  <div className="mini-ring-wrap">
                    <svg className="mini-ring" viewBox="0 0 120 120" aria-hidden="true">
                      <circle cx="60" cy="60" r="54" className="ring-track" />
                      <circle cx="60" cy="60" r="54" className="ring-fill" style={{ strokeDasharray: ringCirc, strokeDashoffset: ringOffset }} />
                    </svg>
                    <div className="mini-ring-inner">
                      <span className="mini-ring-value">{Math.round(stepPct)}%</span>
                    </div>
                  </div>
                </div>

                <div className="progress-block">
                  <div className="progress-meta">
                    <span>{formatNumber(steps)} / {formatNumber(safeGoal)}</span>
                    <span className="progress-remaining">
                      {steps >= safeGoal ? 'Goal reached!' : `${formatNumber(safeGoal - steps)} to go`}
                    </span>
                  </div>
                  <div className="progress-track" role="progressbar" aria-label="Steps progress" aria-valuenow={steps} aria-valuemin={0} aria-valuemax={safeGoal}>
                    <div className="progress-fill" style={{ width: `${stepPct}%` }}></div>
                  </div>
                </div>

                <div className="live-track">
                  <div className="live-track-top">
                    <div className="live-track-status">
                      <span className={`live-dot ${isTracking ? 'on' : ''} ${trackingStatus === 'denied' || trackingStatus === 'unsupported' || trackingStatus === 'error' ? 'warn' : ''}`} aria-hidden="true"></span>
                      <div>
                        <p className="live-track-title">Live walk tracking</p>
                        <p className="live-track-note">{trackingNote}</p>
                      </div>
                    </div>
                    <div className="live-track-actions">
                      <button type="button" className={`btn btn-sm ${isTracking ? 'btn-ghost' : 'btn-primary'}`} onClick={toggleTracking}>
                        {isTracking ? 'Pause tracking' : (trackingStatus === 'starting' ? 'Starting...' : 'Start live tracking')}
                      </button>
                    </div>
                  </div>
                  <div className="live-track-meta">
                    <span className="live-pill">Live steps this session: <strong>{formatNumber(liveSteps)}</strong></span>
                    <button type="button" className="link-btn" onClick={resetLiveSteps}>Reset session count</button>
                  </div>
                </div>

                <div className="step-actions">
                  <button type="button" className="btn btn-primary" onClick={() => addSteps(500)}>+ 500 steps</button>
                  <button type="button" className="btn btn-ghost" onClick={() => addSteps(1000)}>+ 1,000</button>
                  <button type="button" className="btn btn-ghost" onClick={() => addSteps(-500)}>- 500</button>
                </div>
                <form className="step-custom" onSubmit={handleAddCustomSteps}>
                  <label className="sr-only" htmlFor="customSteps">Add custom steps</label>
                  <input
                    id="customSteps"
                    type="number"
                    inputMode="numeric"
                    placeholder="Add custom steps (e.g. 2500)"
                    value={stepInput}
                    onChange={(e) => setStepInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">Add</button>
                </form>

                <form className="step-custom goal-form" onSubmit={handleSetGoal}>
                  <label className="field-label goal-label" htmlFor="goalSteps">Daily step target</label>
                  <div className="goal-input-row">
                    <input
                      id="goalSteps"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      step="100"
                      placeholder="Set target (e.g. 10000)"
                      value={goalInput}
                      onChange={(e) => setGoalInput(e.target.value)}
                    />
                    <button type="submit" className="btn btn-ghost btn-sm">Set target</button>
                  </div>
                  <p className="goal-hint">Default is 10,000 steps. Set your own target anytime.</p>
                </form>
              </div>

              <div className="tracker-side">
                <div className="card stat-card reveal stagger-1">
                  <div className="stat-card-top">
                    <div className="stat-icon stat-icon-lime" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 3v4m0 10v4M3 12h4m10 0h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8"/></svg>
                    </div>
                    <p className="card-label">Calories burned</p>
                  </div>
                  <p className="stat-value">{formatNumber(caloriesBurned)} <span className="stat-unit">kcal</span></p>
                  <p className="stat-note">Estimated from steps + active minutes.</p>
                </div>

                <div className="card stat-card reveal stagger-2">
                  <div className="stat-card-top">
                    <div className="stat-icon stat-icon-teal" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 12h3l2 5 4-10 2 5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <p className="card-label">Distance</p>
                  </div>
                  <p className="stat-value">{distanceKm} <span className="stat-unit">km</span></p>
                  <p className="stat-note">Based on your step count today.</p>
                </div>

                <div className="card stat-card reveal stagger-3">
                  <div className="stat-card-top">
                    <div className="stat-icon stat-icon-coral" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8"/></svg>
                    </div>
                    <p className="card-label">Active minutes</p>
                  </div>
                  <div className="stat-row">
                    <p className="stat-value">{activeMin} <span className="stat-unit">min</span></p>
                    <div className="stepper">
                      <button type="button" className="stepper-btn" aria-label="Decrease active minutes" onClick={() => setActiveMin((v) => Math.max(0, v - 5))}>−</button>
                      <button type="button" className="stepper-btn" aria-label="Increase active minutes" onClick={() => setActiveMin((v) => v + 5)}>+</button>
                    </div>
                  </div>
                  <p className="stat-note">Target: 30+ minutes of movement.</p>
                </div>

                <div className="card stat-card reveal stagger-4">
                  <div className="stat-card-top">
                    <div className="stat-icon stat-icon-sand" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 3s6 6.5 6 10a6 6 0 1 1-12 0c0-3.5 6-10 6-10Z" stroke="currentColor" strokeWidth="1.8"/></svg>
                    </div>
                    <p className="card-label">Water</p>
                  </div>
                  <div className="stat-row">
                    <p className="stat-value">{water} <span className="stat-unit">/ 8 glasses</span></p>
                    <div className="stepper">
                      <button type="button" className="stepper-btn" aria-label="Decrease water" onClick={() => setWater((v) => Math.max(0, v - 1))}>−</button>
                      <button type="button" className="stepper-btn" aria-label="Increase water" onClick={() => setWater((v) => Math.min(20, v + 1))}>+</button>
                    </div>
                  </div>
                  <div className="water-dots" aria-hidden="true">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <span key={i} className={`water-dot ${i < water ? 'filled' : ''}`}></span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CALCULATORS */}
        <section className="section section-calc" id="calculators">
          <div className="container">
            <div className="section-head">
              <p className="section-label"><span>Fitness calculators</span></p>
              <h2 className="section-title">KNOW YOUR <span className="accent">NUMBERS.</span></h2>
              <p className="section-desc">A few honest numbers help you train smarter. Calculate your BMI, daily calories, and running pace.</p>
            </div>

            <div className="calc-layout">
              <div className="card calc-card reveal">
                <div className="tabs" role="tablist" aria-label="Calculator type">
                  <button type="button" role="tab" aria-selected={calcTab === 'bmi'} className={`tab ${calcTab === 'bmi' ? 'active' : ''}`} onClick={() => setCalcTab('bmi')}>BMI &amp; Calories</button>
                  <button type="button" role="tab" aria-selected={calcTab === 'pace'} className={`tab ${calcTab === 'pace' ? 'active' : ''}`} onClick={() => setCalcTab('pace')}>Pace calculator</button>
                </div>

                {calcTab === 'bmi' ? (
                  <div className="calc-form tab-panel-anim" role="tabpanel" key="bmi">
                    <div className="form-grid">
                      <label className="field">
                        <span className="field-label">Sex</span>
                        <select value={sex} onChange={(e) => setSex(e.target.value)}>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                        </select>
                      </label>
                      <label className="field">
                        <span className="field-label">Age</span>
                        <input type="number" min="10" max="100" value={age} onChange={(e) => setAge(e.target.value)} />
                      </label>
                      <label className="field">
                        <span className="field-label">Height (cm)</span>
                        <input type="number" min="100" max="230" value={height} onChange={(e) => setHeight(e.target.value)} />
                      </label>
                      <label className="field">
                        <span className="field-label">Weight (kg)</span>
                        <input type="number" min="30" max="250" value={weight} onChange={(e) => setWeight(e.target.value)} />
                      </label>
                      <label className="field field-full">
                        <span className="field-label">Activity level</span>
                        <select value={activity} onChange={(e) => setActivity(e.target.value)}>
                          <option value="1.2">Sedentary (little or no exercise)</option>
                          <option value="1.375">Light (1-3 days/week)</option>
                          <option value="1.55">Moderate (3-5 days/week)</option>
                          <option value="1.725">Very active (6-7 days/week)</option>
                          <option value="1.9">Athlete (hard training daily)</option>
                        </select>
                      </label>
                      <label className="field field-full">
                        <span className="field-label">Goal</span>
                        <div className="segmented">
                          <button type="button" className={`seg ${goal === 'lose' ? 'active' : ''}`} onClick={() => setGoal('lose')}>Lose fat</button>
                          <button type="button" className={`seg ${goal === 'maintain' ? 'active' : ''}`} onClick={() => setGoal('maintain')}>Maintain</button>
                          <button type="button" className={`seg ${goal === 'gain' ? 'active' : ''}`} onClick={() => setGoal('gain')}>Build muscle</button>
                        </div>
                      </label>
                    </div>
                    <p className="calc-disclaimer">Estimates using the Mifflin-St Jeor formula. For personal medical guidance, consult a professional.</p>
                  </div>
                ) : (
                  <div className="calc-form tab-panel-anim" role="tabpanel" key="pace">
                    <div className="form-grid">
                      <label className="field field-full">
                        <span className="field-label">Distance</span>
                        <select value={paceDistance} onChange={(e) => setPaceDistance(e.target.value)}>
                          <option value="5">5 km</option>
                          <option value="10">10 km</option>
                          <option value="21.0975">Half Marathon (21.1 km)</option>
                          <option value="42.195">Marathon (42.2 km)</option>
                        </select>
                      </label>
                      <div className="field field-full">
                        <span className="field-label">Finish time</span>
                        <div className="time-inputs">
                          <label className="time-input">
                            <input type="number" min="0" max="23" value={paceHours} onChange={(e) => setPaceHours(e.target.value)} />
                            <span>hr</span>
                          </label>
                          <label className="time-input">
                            <input type="number" min="0" max="59" value={paceMinutes} onChange={(e) => setPaceMinutes(e.target.value)} />
                            <span>min</span>
                          </label>
                          <label className="time-input">
                            <input type="number" min="0" max="59" value={paceSeconds} onChange={(e) => setPaceSeconds(e.target.value)} />
                            <span>sec</span>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="pace-presets">
                      <span className="pace-presets-label">Quick presets:</span>
                      <button type="button" className="chip" onClick={() => { setPaceDistance('5'); setPaceHours('0'); setPaceMinutes('25'); setPaceSeconds('0'); }}>5K in 25:00</button>
                      <button type="button" className="chip" onClick={() => { setPaceDistance('10'); setPaceHours('0'); setPaceMinutes('50'); setPaceSeconds('0'); }}>10K in 50:00</button>
                      <button type="button" className="chip" onClick={() => { setPaceDistance('21.0975'); setPaceHours('1'); setPaceMinutes('45'); setPaceSeconds('0'); }}>HM in 1:45</button>
                    </div>
                    <p className="calc-disclaimer">Use this to plan race splits and training paces.</p>
                  </div>
                )}
              </div>

              <div className="calc-results reveal stagger-2">
                {calcTab === 'bmi' ? (
                  <>
                    <div className="card result-card result-card-accent">
                      <p className="card-label">Daily calorie target</p>
                      <p className="result-big">{formatNumber(calc.target)} <span className="result-unit">kcal / day</span></p>
                      <p className="result-sub">
                        {goal === 'lose' && 'A gentle deficit for sustainable fat loss.'}
                        {goal === 'maintain' && 'Eat around this to maintain your weight.'}
                        {goal === 'gain' && 'A small surplus to support muscle gain.'}
                      </p>
                    </div>
                    <div className="result-grid">
                      <div className="card result-card">
                        <p className="card-label">BMI</p>
                        <p className="result-value">{calc.bmi}</p>
                        <p className="result-tag">{calc.bmiLabel}</p>
                      </div>
                      <div className="card result-card">
                        <p className="card-label">BMR</p>
                        <p className="result-value">{formatNumber(calc.bmr)}</p>
                        <p className="result-tag">kcal at rest</p>
                      </div>
                      <div className="card result-card">
                        <p className="card-label">TDEE</p>
                        <p className="result-value">{formatNumber(calc.tdee)}</p>
                        <p className="result-tag">kcal maintenance</p>
                      </div>
                    </div>
                    <div className="card result-card">
                      <p className="card-label">Suggested macros</p>
                      <div className="macro-rows">
                        <div className="macro-row">
                          <div className="macro-meta"><span className="macro-name"><span className="macro-dot macro-dot-lime"></span>Protein</span><span className="macro-val">{calc.protein}g</span></div>
                          <div className="macro-bar"><div className="macro-fill macro-fill-lime" style={{ width: '100%' }}></div></div>
                        </div>
                        <div className="macro-row">
                          <div className="macro-meta"><span className="macro-name"><span className="macro-dot macro-dot-teal"></span>Carbs</span><span className="macro-val">{calc.carbs}g</span></div>
                          <div className="macro-bar"><div className="macro-fill macro-fill-teal" style={{ width: '100%' }}></div></div>
                        </div>
                        <div className="macro-row">
                          <div className="macro-meta"><span className="macro-name"><span className="macro-dot macro-dot-coral"></span>Fats</span><span className="macro-val">{calc.fats}g</span></div>
                          <div className="macro-bar"><div className="macro-fill macro-fill-coral" style={{ width: '100%' }}></div></div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="card result-card result-card-accent">
                      <p className="card-label">Pace per km</p>
                      <p className="result-big">{pace.perKm} <span className="result-unit">/ km</span></p>
                      <p className="result-sub">Your average pace for the selected distance.</p>
                    </div>
                    <div className="result-grid">
                      <div className="card result-card">
                        <p className="card-label">Pace per mile</p>
                        <p className="result-value">{pace.perMile}</p>
                        <p className="result-tag">/ mile</p>
                      </div>
                      <div className="card result-card">
                        <p className="card-label">Avg speed</p>
                        <p className="result-value">{pace.speed}</p>
                        <p className="result-tag">km/h</p>
                      </div>
                    </div>
                    <div className="card result-card pace-tip">
                      <p className="card-label">Training tip</p>
                      <p className="pace-tip-text">Easy runs should feel 60-90 sec/km slower than your 5K pace. Save the fast stuff for quality sessions.</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
        {/* TRAINING */}
        <section className="section section-training" id="training">
          <div className="container">
            <div className="section-head section-head-row">
              <div>
                <p className="section-label"><span>Sport training</span></p>
                <h2 className="section-title">TRAIN FOR <span className="accent">YOUR SPORT.</span></h2>
                <p className="section-desc">Pick a goal and get a clear weekly structure. Built for real life &mdash; consistent, balanced, and progressive.</p>
              </div>
            </div>

            <div className="sport-tabs" role="tablist" aria-label="Choose a sport">
              {Object.entries(TRAINING).map(([key, plan]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={sport === key}
                  className={`sport-tab ${sport === key ? 'active' : ''}`}
                  onClick={() => setSport(key)}
                >
                  <span className="sport-tab-name">{plan.name}</span>
                  <span className="sport-tab-tag">{plan.tag}</span>
                </button>
              ))}
            </div>

            <div className="plan-layout plan-anim" key={sport}>
              <div className="plan-main">
                <div className="plan-hero card">
                  <div className="plan-hero-top">
                    <p className="plan-tag">{activePlan.tag}</p>
                    <h3 className="plan-name">{activePlan.name}</h3>
                    <p className="plan-headline">{activePlan.headline}</p>
                    <p className="plan-desc">{activePlan.description}</p>
                  </div>
                  <div className="plan-stats">
                    {activePlan.stats.map((s) => (
                      <div className="plan-stat" key={s.label}>
                        <span className="plan-stat-value">{s.value}</span>
                        <span className="plan-stat-label">{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="plan-week">
                  {activePlan.weekly.map((d) => (
                    <div className="plan-day card" key={d.day}>
                      <div className="plan-day-top">
                        <span className="plan-day-name">{d.day}</span>
                        <span className="plan-day-dot" aria-hidden="true"></span>
                      </div>
                      <p className="plan-day-title">{d.title}</p>
                      <p className="plan-day-detail">{d.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="plan-side">
                <div className="card plan-tips reveal stagger-1">
                  <p className="card-label">Coach notes</p>
                  <ul className="tips-list">
                    {activePlan.tips.map((t, i) => (
                      <li className="tip-item" key={i}>
                        <span className="tip-bullet" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card plan-cta-card reveal stagger-2">
                  <p className="plan-cta-kicker">The rule</p>
                  <p className="plan-cta-quote">"Show up. Do the work. <span className="accent">Recover.</span>"</p>
                  <p className="plan-cta-sub">The best plan is the one you can repeat week after week.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* NUTRITION */}
        <section className="section section-nutrition" id="nutrition">
          <div className="container">
            <div className="section-head section-head-row">
              <div>
                <p className="section-label"><span>Nutrition</span></p>
                <h2 className="section-title">FUEL THE <span className="accent">WORK.</span></h2>
                <p className="section-desc">Training breaks you down. Food builds you back up. Use these simple, sport-friendly meal ideas as a starting point.</p>
              </div>
              <div className="diet-filter">
                <label className="field-label" htmlFor="diet-select">Diet preference</label>
                <select id="diet-select" value={diet} onChange={(e) => setDiet(e.target.value)}>
                  <option value="balanced">Balanced</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="highprotein">High protein</option>
                </select>
              </div>
            </div>

            <div className="nutrition-note card">
              <span className="nutrition-note-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 8v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8"/></svg>
              </span>
              <p><span className="nutrition-note-strong">Your focus:</span> {dietNote}</p>
            </div>

            <div className="meals-grid">
              {MEALS.map((meal) => (
                <article className={`card meal-card reveal stagger-${(MEALS.indexOf(meal) % 4) + 1}`} key={meal.name}>
                  <div className="meal-top">
                    <span className={`meal-tag meal-tag-${meal.color}`}>{meal.tag}</span>
                    <span className="meal-kcal">{meal.kcal} kcal</span>
                  </div>
                  <h3 className="meal-name">{meal.name}</h3>
                  <ul className="meal-items">
                    {meal.items.map((item) => (
                      <li key={item}><span className="meal-bullet" aria-hidden="true"></span>{item}</li>
                    ))}
                  </ul>
                  <div className="meal-macros">
                    <div className="meal-macro">
                      <span className="meal-macro-val">{meal.macros.p}g</span>
                      <span className="meal-macro-label">Protein</span>
                    </div>
                    <div className="meal-macro">
                      <span className="meal-macro-val">{meal.macros.c}g</span>
                      <span className="meal-macro-label">Carbs</span>
                    </div>
                    <div className="meal-macro">
                      <span className="meal-macro-val">{meal.macros.f}g</span>
                      <span className="meal-macro-label">Fat</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="nutrition-bottom">
              <div className="card nutrition-targets reveal">
                <div className="nutrition-targets-head">
                  <div>
                    <p className="card-label">Your daily targets</p>
                    <h3 className="nutrition-targets-title">Based on your calculator</h3>
                  </div>
                  <a className="inline-link" href="#calculators">Adjust in calculator</a>
                </div>
                <div className="targets-grid">
                  <div className="target">
                    <span className="target-value">{formatNumber(calc.target)}</span>
                    <span className="target-label">Calories / day</span>
                  </div>
                  <div className="target">
                    <span className="target-value">{calc.protein}g</span>
                    <span className="target-label">Protein</span>
                  </div>
                  <div className="target">
                    <span className="target-value">{calc.carbs}g</span>
                    <span className="target-label">Carbs</span>
                  </div>
                  <div className="target">
                    <span className="target-value">{calc.fats}g</span>
                    <span className="target-label">Fats</span>
                  </div>
                </div>
              </div>

              <div className="tips-grid">
                {NUTRITION_TIPS.map((tip) => (
                  <div className="card tip-card reveal stagger-1" key={tip.icon}>
                    <span className="tip-num">{tip.icon}</span>
                    <h3 className="tip-title">{tip.title}</h3>
                    <p className="tip-text">{tip.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="section cta-banner">
          <div className="container cta-banner-inner">
            <div>
              <p className="section-label"><span>Ready when you are</span></p>
              <h2 className="section-title">BUILD THE HABIT. <span className="accent">EARN THE RESULT.</span></h2>
              <p className="section-desc">Track your steps, fuel your body, and train with a plan that matches your sport.</p>
            </div>
            <a className="btn btn-primary" href="#tracker">Back to tracker</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                  <path d="M3 12h3l2-5 4 10 2-5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="brand-name">PULSE<span className="brand-accent">FIT</span></span>
            </div>
            <p className="footer-tagline">Track. Train. Fuel. Repeat.</p>
          </div>
          <div className="footer-nav">
            <a href="#tracker">Tracker</a>
            <a href="#calculators">Calculators</a>
            <a href="#training">Training</a>
            <a href="#nutrition">Nutrition</a>
          </div>
          <p className="footer-note">Built with React. For educational &amp; motivational use &mdash; not medical advice.</p>
        </div>
      </footer>
    </div>
  )
}

export default App





