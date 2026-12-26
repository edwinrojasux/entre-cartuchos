import '@testing-library/jest-dom'
import { TextEncoder, TextDecoder } from 'node:util'
import { jest } from '@jest/globals'

globalThis.TextEncoder = TextEncoder
globalThis.TextDecoder = TextDecoder

window.scrollTo = jest.fn()