import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'

type SubmitState = 'idle' | 'loading' | 'success' | 'error'
type FormData = { name: string; email: string; message: string }

const EMAILJS_SERVICE_ID = 'service_stvu0nv'
const EMAILJS_TEMPLATE_ID = 'template_8svldmg'
const EMAILJS_PUBLIC_KEY = 'g0JqCkGrLoP8PNfqW'

// ─── InputField must live OUTSIDE ContactForm ────────────────────────────────
// Defining it inside would create a new component type on every render,
// causing React to unmount/remount it and lose input focus on every keystroke.
interface InputFieldProps {
  id: string
  name: keyof FormData
  label: string
  type?: string
  isTextarea?: boolean
  formData: FormData
  focused: string | null
  setFormData: React.Dispatch<React.SetStateAction<FormData>>
  setFocused: React.Dispatch<React.SetStateAction<string | null>>
}

function InputField({
  id, name, label, type = 'text', isTextarea = false,
  formData, focused, setFormData, setFocused,
}: InputFieldProps) {
  const isFocused = focused === name
  const hasValue = formData[name]

  return (
    <div style={{ position: 'relative', marginBottom: '2rem' }}>
      {/* Floating label */}
      <motion.label
        htmlFor={id}
        animate={{
          y: isFocused || hasValue ? -20 : 0,
          fontSize: isFocused || hasValue ? '0.65rem' : '0.8rem',
          color: isFocused ? '#00FF41' : 'rgba(224,255,224,0.35)',
        }}
        transition={{ duration: 0.25 }}
        style={{
          position: 'absolute',
          left: 0,
          top: '0.75rem',
          fontFamily: 'JetBrains Mono',
          letterSpacing: '0.1em',
          pointerEvents: 'none',
          transformOrigin: 'left',
        }}
      >
        {label}
      </motion.label>

      {isTextarea ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          value={formData[name]}
          onChange={(e) => setFormData((p) => ({ ...p, [name]: e.target.value }))}
          onFocus={() => setFocused(name)}
          onBlur={() => setFocused(null)}
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            borderBottom: `1px solid ${isFocused ? 'transparent' : 'rgba(0,255,65,0.2)'}`,
            color: '#e0ffe0',
            fontFamily: 'JetBrains Mono',
            fontSize: '0.8rem',
            padding: '2rem 0 0.5rem',
            outline: 'none',
            resize: 'none',
            lineHeight: 1.6,
          }}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={formData[name]}
          onChange={(e) => setFormData((p) => ({ ...p, [name]: e.target.value }))}
          onFocus={() => setFocused(name)}
          onBlur={() => setFocused(null)}
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            borderBottom: `1px solid ${isFocused ? 'transparent' : 'rgba(0,255,65,0.2)'}`,
            color: '#e0ffe0',
            fontFamily: 'JetBrains Mono',
            fontSize: '0.8rem',
            padding: '2rem 0 0.5rem',
            outline: 'none',
          }}
        />
      )}

      {/* Animated bottom border */}
      <motion.div
        animate={{ scaleX: isFocused ? 1 : 0 }}
        initial={{ scaleX: 0 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: 'linear-gradient(90deg, #00FF41, #10B981)',
          boxShadow: '0 0 8px #00FF41',
          transformOrigin: 'left',
        }}
      />
    </div>
  )
}
// ─────────────────────────────────────────────────────────────────────────────

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' })
  const [focused, setFocused] = useState<string | null>(null)
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setSubmitState('loading')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Nandan Reddy',
        },
        EMAILJS_PUBLIC_KEY,
      )
      setSubmitState('success')
      setTimeout(() => {
        setSubmitState('idle')
        setFormData({ name: '', email: '', message: '' })
      }, 3000)
    } catch {
      setSubmitState('error')
      setTimeout(() => setSubmitState('idle'), 3000)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <InputField id="contact-name" name="name" label="// name"
        formData={formData} focused={focused} setFormData={setFormData} setFocused={setFocused} />
      <InputField id="contact-email" name="email" label="// email" type="email"
        formData={formData} focused={focused} setFormData={setFormData} setFocused={setFocused} />
      <InputField id="contact-message" name="message" label="// message" isTextarea
        formData={formData} focused={focused} setFormData={setFormData} setFocused={setFocused} />

      {/* Multi-step submit button */}
      <motion.button
        id="contact-submit"
        type="submit"
        disabled={submitState === 'loading' || submitState === 'success'}
        whileHover={submitState === 'idle' ? { scale: 1.03 } : undefined}
        whileTap={submitState === 'idle' ? { scale: 0.97 } : undefined}
        style={{
          width: '100%',
          padding: '0.9rem',
          background: submitState === 'success'
            ? 'rgba(0,255,65,0.15)'
            : 'linear-gradient(135deg, rgba(0,255,65,0.1), rgba(0,255,65,0.05))',
          border: `1px solid ${submitState === 'success' ? '#00FF41' : 'rgba(0,255,65,0.4)'}`,
          borderRadius: '6px',
          cursor: submitState === 'idle' ? 'pointer' : 'default',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: submitState === 'success' ? '0 0 20px rgba(0,255,65,0.3)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <AnimatePresence mode="wait">
          {submitState === 'idle' && (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ fontFamily: 'JetBrains Mono', fontSize: '0.8rem', color: '#00FF41', letterSpacing: '0.12em' }}
            >
              SEND_MESSAGE()
            </motion.span>
          )}
          {submitState === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{
                  width: 18, height: 18,
                  border: '2px solid rgba(0,255,65,0.3)',
                  borderTop: '2px solid #00FF41',
                  borderRadius: '50%',
                }}
              />
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: '#00FF41' }}>
                transmitting...
              </span>
            </motion.div>
          )}
          {submitState === 'success' && (
            <motion.div
              key="success"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
            >
              <motion.svg
                width="20" height="20" viewBox="0 0 24 24" fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <motion.path
                  d="M5 13l4 4L19 7"
                  stroke="#00FF41"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                />
              </motion.svg>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: '#00FF41' }}>
                message_sent!
              </span>
            </motion.div>
          )}
          {submitState === 'error' && (
            <motion.div
              key="error"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
            >
              <span style={{ fontSize: '1.1rem' }}>⚠️</span>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: '#FF4141' }}>
                error_sending — try again
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </form>
  )
}
