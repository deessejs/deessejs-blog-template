import { createClient, deesseServer } from "deesse/react"
import type { DeesseRuntime } from "@deessejs-blog/runtime"

export const client = createClient({ server: deesseServer<DeesseRuntime>() })
