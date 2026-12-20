/* ==========================================================================
   T333 — OCS Substrate & KickLang Meta-Framework
   Vanilla JS interactivity: specimens, architecture layers, TAS lifecycle,
   schema inspector, 19 canonical roles + neutrality toggle, consent loop
   DAG simulator, reference Spaces switcher, theme toggle, mobile nav.
   ========================================================================== */

(function () {
  'use strict';

  const REPO_BASE = 'https://github.com/deniskropp/t333/blob/main/';

  // ---------- Utility: HTML escaping ----------
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---------- 1. KickLang Specimen Data ----------
  const SPECIMENS = {
    init: {
      caption: 'HelioDeck bootstrap directives',
      path: 'examples/HelioDeck-space-init.md',
      raw: `⫻cmd/mode:Hybrid
⫻cmd/lang:KickLang
⫻cmd/exec:Fizz La Metta sync
⫻cmd/broadcast:{event:"SpaceInit", state:"active", space:"HelioDeck"}

⫻data/obj: "Enable autonomous cross-agent creativity for innovation prototyping under ethical governance in HelioDeck"
⫻data/state: {
  phase: "boot",
  threads: 0,
  ethics: "clear",
  mode: "Hybrid",
  space: "HelioDeck",
  coherence: "high"
}
⫻data/trace: "HelioDeck initialization log - immutable"`,
      html: `<span class="tok-sigil">⫻cmd/mode:</span><span class="tok-val">Hybrid</span>
<span class="tok-sigil">⫻cmd/lang:</span><span class="tok-val">KickLang</span>
<span class="tok-sigil">⫻cmd/exec:</span><span class="tok-val">Fizz La Metta</span> sync
<span class="tok-sigil">⫻cmd/broadcast:</span>{<span class="tok-key">event</span>:<span class="tok-str">"SpaceInit"</span>, <span class="tok-key">state</span>:<span class="tok-str">"active"</span>, <span class="tok-key">space</span>:<span class="tok-str">"HelioDeck"</span>}

<span class="tok-sigil">⫻data/obj:</span> <span class="tok-str">"Enable autonomous cross-agent creativity for innovation prototyping under ethical governance in HelioDeck"</span>
<span class="tok-sigil">⫻data/state:</span> {
  <span class="tok-key">phase</span>: <span class="tok-str">"boot"</span>,
  <span class="tok-key">threads</span>: <span class="tok-val">0</span>,
  <span class="tok-key">ethics</span>: <span class="tok-str">"clear"</span>,
  <span class="tok-key">mode</span>: <span class="tok-str">"Hybrid"</span>,
  <span class="tok-key">space</span>: <span class="tok-str">"HelioDeck"</span>,
  <span class="tok-key">coherence</span>: <span class="tok-str">"high"</span>
}
<span class="tok-sigil">⫻data/trace:</span> <span class="tok-str">"HelioDeck initialization log - immutable"</span>`
    },
    kernel: {
      caption: 'Normative Result<T, E> & Error concepts',
      path: 'canon/runtime.kl',
      raw: `concept Error {
  description: "Structured error returned instead of free-form error strings."
  schema_ref: "schemas/error.schema.json"
  properties: {
    code: "string",
    message: "string",
    details: "optional<map<string, any>>",
    retryable: "boolean"
  }
}

concept Result {
  description: "Generic outcome type Result<T, E>: exactly one of value or error is set."
  type_params: [T, E]
  properties: {
    ok: "boolean",
    value: "optional<T>",
    error: "optional<E>"
  }
}

concept ArtifactStore {
  description: "Abstract key/value store for artifacts."
  functions: [AddArtifact, GetArtifact]
}`,
      html: `<span class="tok-sigil">concept</span> <span class="tok-val">Error</span> {
  <span class="tok-key">description</span>: <span class="tok-str">"Structured error returned instead of free-form error strings."</span>
  <span class="tok-key">schema_ref</span>: <span class="tok-str">"schemas/error.schema.json"</span>
  <span class="tok-key">properties</span>: {
    <span class="tok-key">code</span>: <span class="tok-str">"string"</span>,
    <span class="tok-key">message</span>: <span class="tok-str">"string"</span>,
    <span class="tok-key">details</span>: <span class="tok-str">"optional&lt;map&lt;string, any&gt;&gt;"</span>,
    <span class="tok-key">retryable</span>: <span class="tok-str">"boolean"</span>
  }
}

<span class="tok-sigil">concept</span> <span class="tok-val">Result</span> {
  <span class="tok-key">description</span>: <span class="tok-str">"Generic outcome type Result&lt;T, E&gt;: exactly one of value or error is set."</span>
  <span class="tok-key">type_params</span>: [<span class="tok-val">T</span>, <span class="tok-val">E</span>]
  <span class="tok-key">properties</span>: {
    <span class="tok-key">ok</span>: <span class="tok-str">"boolean"</span>,
    <span class="tok-key">value</span>: <span class="tok-str">"optional&lt;T&gt;"</span>,
    <span class="tok-key">error</span>: <span class="tok-str">"optional&lt;E&gt;"</span>
  }
}

<span class="tok-sigil">concept</span> <span class="tok-val">ArtifactStore</span> {
  <span class="tok-key">description</span>: <span class="tok-str">"Abstract key/value store for artifacts."</span>
  <span class="tok-key">functions</span>: [<span class="tok-val">AddArtifact</span>, <span class="tok-val">GetArtifact</span>]
}`
    },
    tas: {
      caption: 'PurifyTAS & PlanFromTAS lifecycle',
      path: 'canon/tas.kl',
      raw: `# Lifecycle: ⫻data/obj → ⫻data/tas → ⫻data/ptas → ⫻data/spec

concept TASCategory {
  enum: [Init, Analysis, Planning, Execution, Refactoring, Review]
}

concept ExtractTAS {
  input: { high_level_goal: "string", inputs: "list<Artifact>" }
  output: "Result<list<TAS>, Error>"
}

concept PurifyTAS {
  input: { raw: "list<TAS>" }
  output: "Result<list<TAS>, Error>" # error.code = "invalid_tas"
  invariant: "output ids are unique; every output TAS satisfies schemas/tas.schema.json"
}

concept PlanFromTAS {
  input: { high_level_goal: "string", ptas: "list<TAS>" }
  output: "Result<Plan, Error>"
}`,
      html: `<span class="tok-comment"># Lifecycle: ⫻data/obj → ⫻data/tas → ⫻data/ptas → ⫻data/spec</span>

<span class="tok-sigil">concept</span> <span class="tok-val">TASCategory</span> {
  <span class="tok-key">enum</span>: [<span class="tok-str">Init</span>, <span class="tok-str">Analysis</span>, <span class="tok-str">Planning</span>, <span class="tok-str">Execution</span>, <span class="tok-str">Refactoring</span>, <span class="tok-str">Review</span>]
}

<span class="tok-sigil">concept</span> <span class="tok-val">ExtractTAS</span> {
  <span class="tok-key">input</span>: { <span class="tok-key">high_level_goal</span>: <span class="tok-str">"string"</span>, <span class="tok-key">inputs</span>: <span class="tok-str">"list&lt;Artifact&gt;"</span> }
  <span class="tok-key">output</span>: <span class="tok-str">"Result&lt;list&lt;TAS&gt;, Error&gt;"</span>
}

<span class="tok-sigil">concept</span> <span class="tok-val">PurifyTAS</span> {
  <span class="tok-key">input</span>: { <span class="tok-key">raw</span>: <span class="tok-str">"list&lt;TAS&gt;"</span> }
  <span class="tok-key">output</span>: <span class="tok-str">"Result&lt;list&lt;TAS&gt;, Error&gt;"</span> <span class="tok-comment"># invalid_tas</span>
  <span class="tok-key">invariant</span>: <span class="tok-str">"output ids are unique; every output TAS satisfies schemas/tas.schema.json"</span>
}

<span class="tok-sigil">concept</span> <span class="tok-val">PlanFromTAS</span> {
  <span class="tok-key">input</span>: { <span class="tok-key">high_level_goal</span>: <span class="tok-str">"string"</span>, <span class="tok-key">ptas</span>: <span class="tok-str">"list&lt;TAS&gt;"</span> }
  <span class="tok-key">output</span>: <span class="tok-str">"Result&lt;Plan, Error&gt;"</span>
}`
    },
    consent: {
      caption: 'Sample approved ConsentDecision & Request',
      path: 'canon/learning.kl',
      raw: `concept RequestConsent {
  input: { session: "Session", request: "ConsentRequest" }
  output: "Result<ConsentDecision, Error>"
  invariant: "approved under consent/<round_num>/<candidate_id>, all other outcomes under archive/consent/<round_num>/<candidate_id>"
}

concept ReIngest {
  input: { session: "Session", request: "ConsentRequest", decision: "optional<ConsentDecision>" }
  output: "Result<list<Artifact>, Error>"
  # error.code = "consent_missing" | "consent_rejected" | "contract_violation"
  invariant: "on success decision.decision = approved and decision.candidate_hash = request.candidate_hash; on any error nothing is applied"
}`,
      html: `<span class="tok-sigil">concept</span> <span class="tok-val">RequestConsent</span> {
  <span class="tok-key">input</span>: { <span class="tok-key">session</span>: <span class="tok-str">"Session"</span>, <span class="tok-key">request</span>: <span class="tok-str">"ConsentRequest"</span> }
  <span class="tok-key">output</span>: <span class="tok-str">"Result&lt;ConsentDecision, Error&gt;"</span>
  <span class="tok-key">invariant</span>: <span class="tok-str">"approved under consent/&lt;round_num&gt;/&lt;candidate_id&gt;, all other outcomes under archive/consent/&lt;round_num&gt;/&lt;candidate_id&gt;"</span>
}

<span class="tok-sigil">concept</span> <span class="tok-val">ReIngest</span> {
  <span class="tok-key">input</span>: { <span class="tok-key">session</span>: <span class="tok-str">"Session"</span>, <span class="tok-key">request</span>: <span class="tok-str">"ConsentRequest"</span>, <span class="tok-key">decision</span>: <span class="tok-str">"optional&lt;ConsentDecision&gt;"</span> }
  <span class="tok-key">output</span>: <span class="tok-str">"Result&lt;list&lt;Artifact&gt;, Error&gt;"</span>
  <span class="tok-comment"># consent_missing | consent_rejected | contract_violation</span>
  <span class="tok-key">invariant</span>: <span class="tok-str">"on success decision.decision = approved and decision.candidate_hash = request.candidate_hash; on any error nothing is applied"</span>
}`
    }
  };

  // ---------- 2. Architecture Layers ----------
  const LAYERS = {
    '05': {
      badge: 'Layer 05 · Instantiated Environments',
      scope: 'Instance / Template',
      title: 'Spaces & Operational Flows',
      desc: 'Concrete multi-agent workspaces instantiated on top of the normative kernel. Spaces define purpose, operational mode, state payloads, and role assignments without redefining kernel contracts.',
      responsibilities: [
        'Define Space objective, scope, and output focus',
        'Initialize Session backed by an abstract ArtifactStore',
        'Generate typed Plan DAGs and assign concrete agents',
        'Emit immutable trace logs and insight artifacts'
      ],
      invariants: [
        'Consume only abstract kernel types',
        'Concrete bindings are injected at the edges',
        'Examples live strictly outside canon/'
      ],
      links: [
        { label: '04-spaces.md', path: 'docs/architecture/04-spaces.md' },
        { label: 'space-bootstrap.kl.md', path: 'templates/space-bootstrap.kl.md' },
        { label: 'HelioDeck', path: 'examples/HelioDeck-space-init.md' }
      ]
    },
    '04': {
      badge: 'Layer 04 · Meta-Communicative Interface',
      scope: 'Informative Surface',
      title: 'OCS Protocol Surface (⫻ Sections)',
      desc: 'The parseable, human- and agent-readable KickLang notation translating natural-language intent into structured kernel operations using the canonical U+2AFB ⫻ section marker.',
      responsibilities: [
        '⫻cmd/ — execution, halt, mode, language, broadcast directives',
        '⫻data/ — obj, tas, ptas, spec, state, trace, insight, consent',
        '⫻logic/ — branching, reconvergence, learn, consent, validate',
        '⫻flow/ & ⫻team/ — swarm sequences and role matrices'
      ],
      invariants: [
        'Marker is strictly ⫻ (U+2AFB) with no following space',
        'All fallible protocol translations obey Result<T, Error>',
        'System extensions stay under ⫻x-tNNN/ namespaces'
      ],
      links: [
        { label: '03-protocol.md', path: 'docs/architecture/03-protocol.md' },
        { label: 'ocs-space-gen.kl.md', path: 'docs/ocs-space-gen.kl.md' }
      ]
    },
    '03': {
      badge: 'Layer 03 · Contract Registration Units',
      scope: '5 Molecules',
      title: 'Kernel Molecules',
      desc: 'Self-contained KickLang registration manifests that package core normative contracts so Spaces, tooling, and derived systems can reference them as composable units.',
      responsibilities: [
        'result-contracts.kl.md — Result<T, E> and Error discipline',
        'artifact-store.kl.md — AddArtifact / GetArtifact interface',
        'plan-task-dag.kl.md — acyclic Plan and Task graph contract',
        'normative-contracts.kl.md — combined 2.2.0 contract bundle',
        'consent-gated-learning-loop.kl.md — ADR-0007 loop unit'
      ],
      invariants: [
        'Target specific normative files in canon/',
        'Carry version and registration status metadata',
        'Do not duplicate implementation details'
      ],
      links: [
        { label: '02-molecules.md', path: 'docs/architecture/02-molecules.md' },
        { label: 'molecules/', path: 'molecules/normative-contracts.kl.md' },
        { label: 'consent-loop', path: 'molecules/consent-gated-learning-loop.kl.md' }
      ]
    },
    '02': {
      badge: 'Layer 02 · Single Source of Truth',
      scope: 'Normative · canon/',
      title: 'Normative Runtime Kernel',
      desc: 'The implementation-neutral core of T333 (canon 2.3.0; main tracks 2.4.0-draft). Defines every authoritative type, error contract, role ID, JSON Schema 2020-12 file, and consent invariant without referencing any persona, vendor, or filesystem.',
      responsibilities: [
        'runtime.kl — Error, Result, Plan, Task, ArtifactStore, Session, ExecutionContext, LLM, Agent, Orchestrator',
        'tas.kl — TAS, TASCategory, ExtractTAS, PurifyTAS, PlanFromTAS',
        'learning.kl — Principal, ConsentRequest, ConsentDecision, RequestConsent, ReIngest',
        'roles.yaml — 19 abstract functional role IDs',
        'schemas/*.schema.json — 10 JSON Schema Draft 2020-12 definitions'
      ],
      invariants: [
        'No persona, project, person, model, or vendor names',
        'Zero filesystem or SDK assumptions',
        'Verified on every PR by tools/validate.py & tools/lint.py'
      ],
      links: [
        { label: 'canon/SPEC.md', path: 'canon/SPEC.md' },
        { label: 'canon/runtime.kl', path: 'canon/runtime.kl' },
        { label: '01-kernel.md', path: 'docs/architecture/01-kernel.md' }
      ]
    },
    '01': {
      badge: 'Layer 01 · Adapters & Derived Engines',
      scope: 'Non-Canonical',
      title: 'Concrete Bindings',
      desc: 'Language-specific implementations, LLM adapters, storage drivers, and persona profiles live strictly outside canon/. Derived repositories consume t333 main directly without pinning manifests.',
      responsibilities: [
        'Bind abstract LLM.GenerateContent to concrete model providers',
        'Implement ArtifactStore over memory, disk, database, or object storage',
        'Map canonical role IDs to persona profiles (e.g. ocs-classic.yaml)',
        'Power downstream engines such as Python t20 and C++/QML t484'
      ],
      invariants: [
        'Bindings never leak into canon/',
        'Derived repos extend only via ⫻x-tNNN/ namespaces',
        'All changes to canon/ require PR validation'
      ],
      links: [
        { label: '05-bindings.md', path: 'docs/architecture/05-bindings.md' },
        { label: 'runtime-python/', path: 'examples/runtime-python/bindings.kl' },
        { label: 'ocs-classic.yaml', path: 'examples/profiles/ocs-classic.yaml' }
      ]
    }
  };

  // ---------- 3. TAS Stages ----------
  const TAS_STAGES = {
    obj: {
      title: '⫻data/obj — Master Objective',
      desc: 'Starts with a natural-language objective and optional input Artifacts. The objective remains separate from implementation tooling so downstream decomposition stays transferable across domains.',
      sig: 'input: { high_level_goal: "string", inputs: "list<Artifact>" }',
      note: 'Maps to the initial Space objective inside templates/space-bootstrap.kl.md and StartWorkflow.initial_task.'
    },
    extract: {
      title: 'ExtractTAS → ⫻data/tas',
      desc: 'Decomposes a high-level goal into raw Task-Agnostic Steps. Multiple extractors (role: tas-extraction) may run in parallel and consolidate their candidates; an empty list is a valid result meaning no TAS were found.',
      sig: 'ExtractTAS(goal, inputs) → Result<list<TAS>, Error>',
      note: 'Origin: deniskropp/t20 (ADR-0006). Raw steps may still contain duplicates or domain wording before purification.'
    },
    purify: {
      title: 'PurifyTAS → ⫻data/ptas',
      desc: 'Deduplicates overlapping entries, clarifies ambiguous verb-noun phrases, abstracts tool/language references, and orders the remaining steps into a coherent flow validated against schemas/tas.schema.json.',
      sig: 'PurifyTAS(raw: list<TAS>) → Result<list<TAS>, Error>',
      note: 'Invariant: output IDs are unique, description ≥ 30 characters, category ∈ TASCategory. Schema violations return error.code = "invalid_tas".'
    },
    plan: {
      title: 'PlanFromTAS → ⫻data/spec',
      desc: 'Bridges canon/tas.kl into canon/runtime.kl by turning purified TAS into an executable Plan consisting of declared Roles and an acyclic Task DAG (task.requires).',
      sig: 'PlanFromTAS(goal, ptas) → Result<Plan, Error>',
      note: 'Task.name stays optional (ADR-0004): AssignAgent binds concrete Session.agents entries at runtime.'
    }
  };

  // ---------- 4. Schema Inspector ----------
  const SCHEMAS = {
    result: {
      files: ['canon/schemas/error.schema.json'],
      title: 'Result<T, E> & Structured Error',
      desc: 'All fallible kernel operations return Result<T, E> where exactly one of value or error is set (ADR-0002). Error objects replace free-form strings and ambiguous nulls.',
      invariant: 'additionalProperties: false — required keys: code (minLength: 1) and message. retryable defaults to false.',
      errors: ['llm_unavailable', 'invalid_plan', 'task_failed', 'not_found', 'unknown_agent', 'no_agent_for_role', 'invalid_tas', 'consent_missing', 'consent_rejected', 'contract_violation'],
      code: `{
  "code": "not_found",
  "message": "Artifact 'spec/round-1' is not in store.",
  "details": {
    "key": "spec/round-1"
  },
  "retryable": false
}`
    },
    plan: {
      files: ['canon/schemas/plan.schema.json', 'canon/schemas/task.schema.json', 'canon/schemas/role.schema.json'],
      title: 'Plan, Task & Role DAG',
      desc: 'Defines the executable work graph. A Plan lists roles and at least one Task; Task.requires references prerequisite task_ids as a cycle-free DAG. Task.name is optional (ADR-0004).',
      invariant: 'Unique task_ids; requires points only to existing tasks with no cycles; task.role ∈ plan.roles; if task.name is set it must exist in Session.agents.',
      errors: ['invalid_plan', 'unknown_agent', 'no_agent_for_role'],
      code: `{
  "reasoning": "Clarify requirements before building.",
  "roles": [
    { "title": "Planner", "description": "Decomposes goal" },
    { "title": "Engineer", "description": "Implements tasks" }
  ],
  "tasks": [
    { "task_id": "T1", "task": "Collect requirements", "role": "Planner", "requires": [] },
    { "task_id": "T2", "task": "Build prototype", "role": "Engineer", "name": "engineer-1", "requires": ["T1"] }
  ]
}`
    },
    session: {
      files: ['canon/schemas/artifact.schema.json', 'canon/schemas/session.schema.json'],
      title: 'Artifact & Session (Serializable Part)',
      desc: 'Sessions track runtime identity, lifecycle state (init | running | done | failed), registered agents, and an opaque store_ref URI for the abstract ArtifactStore (ADR-0003).',
      invariant: 'No filesystem assumption: persistence flows solely through AddArtifact and GetArtifact. Agent names and roles are required.',
      errors: ['not_found', 'unknown_agent'],
      code: `{
  "session_id": "sess-0001",
  "state": "running",
  "agents": [
    { "name": "planner-1", "role": "workflow-structuring", "model_id": "abstract-model" }
  ],
  "store_ref": "store://memory/sess-0001"
}`
    },
    context: {
      files: ['canon/schemas/execution-context.schema.json', 'canon/schemas/agent-output.schema.json'],
      title: 'ExecutionContext & AgentOutput',
      desc: 'ExecutionContext carries the active typed Plan, step_index (≥ 0), round_num (≥ 0), and working-memory artifacts. Agents return AgentOutput containing text output and optional Artifact files.',
      invariant: 'Cross-round evolution advances round_num + 1 without introducing cycles into plan.tasks.',
      errors: ['task_failed', 'invalid_plan'],
      code: `{
  "session_id": "sess-0001",
  "high_level_goal": "Synthesize governance spec",
  "step_index": 1,
  "round_num": 2,
  "artifacts": {
    "insight/2/l1": "Prefer smaller diffs."
  }
}`
    },
    tas: {
      files: ['canon/schemas/tas.schema.json'],
      title: 'TAS (Task-Agnostic Step)',
      desc: 'Domain-independent reusable action formatted as a concise verb-noun phrase. Originated in deniskropp/t20 (ADR-0006) with optional keywords, applicability notes, usage examples, and typical I/O.',
      invariant: 'Required: id, name, description (≥ 30 chars), category (closed 6-value enum), and purpose. additionalProperties: false.',
      errors: ['invalid_tas'],
      code: `{
  "id": "6f1c2b9e-0d8a-4e7b-9a51-3c2d1e0f4a01",
  "name": "Define Success Criteria",
  "description": "Establish clear, measurable indicators of completion that transcend domains and guide later review.",
  "category": "Planning",
  "purpose": "Ensures alignment on what success means before execution.",
  "keywords": ["criteria", "metrics"],
  "typical_inputs": ["objective"],
  "typical_outputs": ["success criteria"]
}`
    },
    consent: {
      files: ['canon/schemas/consent.schema.json'],
      title: 'ConsentRequest & ConsentDecision',
      desc: 'Draft 2020-12 oneOf schema governing the ADR-0007 learning loop. Conditional allOf rules tie decision values to decided_by_kind and the vetoes array.',
      invariant: 'approved ⇒ decided_by_kind="principal" AND vetoes=[]; vetoed ⇒ decided_by_kind="role" AND vetoes≥1; expired ⇒ decided_by_kind="timeout".',
      errors: ['consent_missing', 'consent_rejected', 'contract_violation'],
      code: `{
  "candidate_id": "c-0001",
  "candidate_hash": "sha256:5f2b9c0e1a7d",
  "decision": "approved",
  "decided_by_kind": "principal",
  "decided_by": "principal-1",
  "reason": "Matches review feedback.",
  "vetoes": [],
  "decided_at": "2026-10-25T18:00:00Z",
  "round_num": 2
}`
    }
  };

  // ---------- 5. 19 Canonical Roles (exact canon/roles.yaml + examples/profiles/ocs-classic.yaml) ----------
  const ROLES = [
    { id: 'tas-extraction', cat: 'flow', fn: 'Decompose a high-level goal into raw Task-Agnostic Steps (canon/tas.kl ExtractTAS)', produces: ['data/tas'], triggers: [], personas: ['GPTASe', 'TASe', 'uTASe'] },
    { id: 'tas-purification', cat: 'flow', fn: 'Deduplicate, abstract and order raw TAS into purified TAS (PurifyTAS)', produces: ['data/ptas'], triggers: [], personas: ['puTASe'] },
    { id: 'workflow-structuring', cat: 'flow', fn: 'Turn purified TAS into an execution spec / Plan; refine prompts', produces: ['data/spec'], triggers: [], personas: ['Lyra'] },
    { id: 'coordination', cat: 'memory', fn: 'Cognitive coordination of the collective; fallback owner when control ownership is ambiguous (rule/fallback)', produces: [], triggers: [], personas: ['Fizz La Metta'] },
    { id: 'orchestration', cat: 'flow', fn: 'Dynamic role adaptation and swarm flow control (canon/runtime.kl Orchestrator)', produces: [], triggers: [], personas: ['Orchestrator'], note: 'concept name' },
    { id: 'knowledge-transfer', cat: 'memory', fn: 'Explain and transfer knowledge between agents and to the user', produces: [], triggers: [], personas: ['AI Tutor'] },
    { id: 'code-investigation', cat: 'engineering', fn: 'Analyse existing code and technical context', produces: [], triggers: [], personas: ['Codein'] },
    { id: 'code-execution', cat: 'engineering', fn: 'Implement and execute code artifacts', produces: [], triggers: [], personas: ['Kodax'] },
    { id: 'system-design', cat: 'engineering', fn: 'System and interaction design', produces: [], triggers: [], personas: ['Aurora'] },
    { id: 'visual-assets', cat: 'engineering', fn: 'Produce visual artifacts', produces: [], triggers: [], personas: ['AR-00L'] },
    { id: 'operational-rules', cat: 'governance', fn: 'Enforce modes and operational rules', produces: [], triggers: [], personas: ['QllickBuzz', 'QllickFizz'] },
    { id: 'strategic-planning', cat: 'flow', fn: 'Strategic and tailored planning', produces: [], triggers: [], personas: ['WePlan'] },
    { id: 'nl-formalization', cat: 'engineering', fn: 'Translate natural language into formal KickLang', produces: [], triggers: [], personas: ['Kick La Metta'] },
    { id: 'ethics-gate', cat: 'governance', veto: true, fn: 'Ethical compliance; may halt execution (cmd/halt:ethics)', produces: [], triggers: ['logic/error:ethics', 'logic/validate:ethics'], personas: ['Dima'] },
    { id: 'integrity-monitor', cat: 'governance', veto: true, fn: 'Integrity and bias monitoring at validation checkpoints', produces: [], triggers: ['logic/error:bias', 'logic/validate:integrity'], personas: ['SystemMonitor'] },
    { id: 'semantic-memory', cat: 'memory', fn: 'Inter-agent memory and semantic consistency', produces: [], triggers: ['logic/validate:semantic'], personas: ['Synapse'] },
    { id: 'temporal-scheduling', cat: 'memory', fn: 'Temporal dependencies and scheduling', produces: [], triggers: ['logic/validate:temporal'], personas: ['Chronos'] },
    { id: 'conflict-resolution', cat: 'governance', fn: 'Resolve conflicts between creative and ethical branches', produces: [], triggers: ['logic/error:conflict'], personas: ['Halin'] },
    { id: 'consent-gate', cat: 'governance', fn: 'Collect and record explicit principal consent before learning output re-enters the system (canon/learning.kl RequestConsent); never grants consent itself', produces: ['data/consent'], triggers: ['logic/consent'], personas: [] }
  ];

  // ---------- 6. Consent Loop Simulator Scenarios ----------
  const SCENARIOS = {
    approved: {
      ok: true,
      badge: 'Ok(list<Artifact>)',
      decision: 'approved',
      decidedBy: 'principal-1 (kind: principal)',
      vetoes: '[] (none)',
      storagePath: 'consent/2/c-0001',
      errorCode: 'none',
      summary: 'Principal explicitly approves candidate_hash sha256:5f2b9c0e1a7d with zero role vetoes. ReIngest applies the approved diff (for prompt_update, via CheckNewPrompt) and emits artifacts as inputs for round_num + 1.',
      invariant: 'canon/learning.kl: Consent is explicit, bound to one candidate_hash and valid for exactly one ReIngest; standing or blanket consent does not exist.',
      nodes: { L1: 'active', ML1: 'active', MI1: 'active', V1: 'approved', V2: 'approved', CG1: 'approved', RI1: 'approved' },
      edges: { 'edge-cg1-ri1': 'approved', 'edge-next-round': 'approved' }
    },
    rejected: {
      ok: false,
      badge: 'Err(consent_rejected)',
      decision: 'rejected',
      decidedBy: 'principal-1 (kind: principal)',
      vetoes: '[] (none)',
      storagePath: 'archive/consent/2/c-0001',
      errorCode: 'consent_rejected',
      summary: 'Principal declines the candidate. Both the request and decision are archived for audit only, ReIngest returns Err(consent_rejected), and the next round (if any) executes on the unchanged state.',
      invariant: 'canon/learning.kl: Artifacts under archive/consent/ are audit records only and MUST NOT appear in round inputs or ExecutionContext.artifacts.',
      nodes: { L1: 'active', ML1: 'active', MI1: 'active', V1: 'approved', V2: 'approved', CG1: 'blocked', RI1: 'halted' },
      edges: { 'edge-cg1-ri1': 'blocked' }
    },
    vetoed: {
      ok: false,
      badge: 'Err(consent_rejected)',
      decision: 'vetoed',
      decidedBy: 'ethics-gate (kind: role)',
      vetoes: '["ethics-gate"]',
      storagePath: 'archive/consent/2/c-0001',
      errorCode: 'consent_rejected',
      summary: 'Even if the Principal approves, a veto from ethics-gate or integrity-monitor always overrides approval. decision becomes "vetoed", nothing is applied, and the record is placed under archive/consent/.',
      invariant: 'canon/learning.kl: Only a Principal may approve; ethics-gate and integrity-monitor may veto; a veto overrides an approval; no role can approve.',
      nodes: { L1: 'active', ML1: 'active', MI1: 'active', V1: 'blocked', V2: 'approved', CG1: 'blocked', RI1: 'halted' },
      edges: { 'edge-v1-cg1': 'blocked', 'edge-cg1-ri1': 'blocked' }
    },
    expired: {
      ok: false,
      badge: 'Err(consent_rejected)',
      decision: 'expired',
      decidedBy: 'consent-gate (kind: timeout)',
      vetoes: '[] (none)',
      storagePath: 'archive/consent/2/c-0001',
      errorCode: 'consent_rejected',
      summary: 'Silence or timeout produces decision: "expired" — never "approved". Nothing is re-ingested and the candidate may only be resubmitted later with changed evidence.',
      invariant: 'canon/learning.kl: Silence or timeout yields expired, never approved. Rejected, vetoed or expired candidates need changed evidence before resubmission.',
      nodes: { L1: 'active', ML1: 'active', MI1: 'active', V1: 'approved', V2: 'approved', CG1: 'blocked', RI1: 'halted' },
      edges: { 'edge-cg1-ri1': 'blocked' }
    },
    agent_principal: {
      ok: false,
      badge: 'Err(contract_violation)',
      decision: 'rejected by gate',
      decidedBy: 'engineer-1 (invalid — in Session.agents)',
      vetoes: '[]',
      storagePath: 'nothing applied',
      errorCode: 'contract_violation',
      summary: 'A runtime agent attempted to approve its own learning candidate. Because decided_by matches an element of Session.agents, ReIngest aborts with contract_violation before mutating anything.',
      invariant: 'canon/learning.kl (Principal): A principal is never an agent; its id MUST NOT equal the name of any element of Session.agents.',
      nodes: { L1: 'active', ML1: 'active', MI1: 'active', V1: 'active', V2: 'active', CG1: 'blocked', RI1: 'blocked' },
      edges: { 'edge-cg1-ri1': 'blocked' }
    },
    hash_mismatch: {
      ok: false,
      badge: 'Err(contract_violation)',
      decision: 'invalidated',
      decidedBy: 'principal-1 (stale hash)',
      vetoes: '[]',
      storagePath: 'nothing applied',
      errorCode: 'contract_violation',
      summary: 'The candidate diff changed after consent was recorded (decision.candidate_hash ≠ request.candidate_hash). ReIngest refuses the tampered or stale payload with contract_violation.',
      invariant: 'canon/learning.kl (ReIngest): On success decision.candidate_hash = request.candidate_hash; on any error nothing is applied.',
      nodes: { L1: 'active', ML1: 'active', MI1: 'blocked', V1: 'active', V2: 'active', CG1: 'blocked', RI1: 'blocked' },
      edges: { 'edge-cg1-ri1': 'blocked' }
    }
  };

  // ---------- 7. Reference Spaces ----------
  const SPACES = {
    heliodeck: {
      name: 'HelioDeck',
      type: 'Swarm-based innovation prototyping lab with ethical oversight',
      mode: 'Hybrid (Creative + Ethical)',
      scope: 'Broad (multi-flow swarm operations)',
      focus: 'Task blueprints, system designs, research insights, adaptive heuristics, prototype artifacts',
      desc: 'Enables autonomous cross-agent creativity for rapid innovation prototyping while maintaining strict ethical, bias, and coherence guardrails. Serves as the canonical example template for concept labs and data-fusion hubs.',
      path: 'examples/HelioDeck-space-init.md',
      code: `<span class="tok-sigil">⫻cmd/mode:</span><span class="tok-val">Hybrid</span>
<span class="tok-sigil">⫻cmd/lang:</span><span class="tok-val">KickLang</span>
<span class="tok-sigil">⫻cmd/exec:</span><span class="tok-val">Fizz La Metta</span> sync
<span class="tok-sigil">⫻cmd/broadcast:</span>{<span class="tok-key">event</span>:<span class="tok-str">"SpaceInit"</span>, <span class="tok-key">state</span>:<span class="tok-str">"active"</span>, <span class="tok-key">space</span>:<span class="tok-str">"HelioDeck"</span>}

<span class="tok-sigil">⫻data/state:</span> {
  <span class="tok-key">phase</span>: <span class="tok-str">"boot"</span>,
  <span class="tok-key">threads</span>: <span class="tok-val">0</span>,
  <span class="tok-key">ethics</span>: <span class="tok-str">"clear"</span>,
  <span class="tok-key">mode</span>: <span class="tok-str">"Hybrid"</span>,
  <span class="tok-key">space</span>: <span class="tok-str">"HelioDeck"</span>,
  <span class="tok-key">coherence</span>: <span class="tok-str">"high"</span>
}`
    },
    aetherweave: {
      name: 'AetherWeave',
      type: 'Hybrid creative narrative & world-building lab',
      mode: 'Hybrid (Creative + Ethical + Reflective learning)',
      scope: 'Broad (multi-flow swarm + emotional resonance cycles)',
      focus: 'Narrative blueprints, world atlases, character codices, branching story artifacts, ethical validation',
      desc: 'Combines creative swarm agents with ethical oversight and iterative learning to produce coherent, high-empathy story substrates for novels, interactive fiction, games, or lore-heavy worlds.',
      path: 'examples/AetherWeave-space-init.md',
      code: `<span class="tok-sigil">⫻cmd/mode:</span><span class="tok-val">Hybrid</span>
<span class="tok-sigil">⫻cmd/lang:</span><span class="tok-val">KickLang</span>
<span class="tok-sigil">⫻cmd/exec:</span><span class="tok-val">Fizz La Metta</span> sync
<span class="tok-sigil">⫻cmd/broadcast:</span>{<span class="tok-key">event</span>:<span class="tok-str">"SpaceInit"</span>, <span class="tok-key">state</span>:<span class="tok-str">"active"</span>, <span class="tok-key">space</span>:<span class="tok-str">"AetherWeave"</span>}

<span class="tok-sigil">⫻data/state:</span> {
  <span class="tok-key">phase</span>: <span class="tok-str">"boot"</span>,
  <span class="tok-key">ethics</span>: <span class="tok-str">"clear"</span>,
  <span class="tok-key">mode</span>: <span class="tok-str">"Hybrid"</span>,
  <span class="tok-key">space</span>: <span class="tok-str">"AetherWeave"</span>,
  <span class="tok-key">resonance</span>: <span class="tok-str">"target-high"</span>,
  <span class="tok-key">iteration</span>: <span class="tok-val">0</span>
}`
    },
    forgeweave: {
      name: 'ForgeWeave',
      type: 'Code + creative substrate evolution & modernization lab',
      mode: 'Hybrid (Technical precision + Creative + Strict validation)',
      scope: 'Broad (technical + hybrid creative flows)',
      focus: 'Modernized codebases, new agent frameworks, substrate extensions, documentation, refactoring artifacts',
      desc: 'Accelerates the evolution of code substrates, agent frameworks, and meta-tools by pairing rigorous code investigation and refactoring with creative swarm exploration.',
      path: 'examples/ForgeWeave-space-init.md',
      code: `<span class="tok-sigil">⫻cmd/mode:</span><span class="tok-val">Hybrid</span>
<span class="tok-sigil">⫻cmd/lang:</span><span class="tok-val">KickLang</span>
<span class="tok-sigil">⫻cmd/exec:</span><span class="tok-val">Fizz La Metta</span> sync
<span class="tok-sigil">⫻cmd/broadcast:</span>{<span class="tok-key">event</span>:<span class="tok-str">"SpaceInit"</span>, <span class="tok-key">state</span>:<span class="tok-str">"active"</span>, <span class="tok-key">space</span>:<span class="tok-str">"ForgeWeave"</span>}

<span class="tok-sigil">⫻data/state:</span> {
  <span class="tok-key">phase</span>: <span class="tok-str">"boot"</span>,
  <span class="tok-key">ethics</span>: <span class="tok-str">"clear"</span>,
  <span class="tok-key">mode</span>: <span class="tok-str">"Hybrid"</span>,
  <span class="tok-key">space</span>: <span class="tok-str">"ForgeWeave"</span>,
  <span class="tok-key">technical_debt</span>: <span class="tok-str">"tracked"</span>,
  <span class="tok-key">iteration</span>: <span class="tok-val">0</span>
}`
    },
    ran: {
      name: 'RAN-Core',
      type: 'Recursive Agent Network reference pattern',
      mode: 'Hybrid (Swarm + Predictive)',
      scope: 'Nested swarm operations with depth & iteration bounds',
      focus: 'Hierarchical TAS graphs, child-agent syntheses, reconverged insights, auditable traces',
      desc: 'Demonstrates hierarchical agent spawning, synthesis, and feedback built purely from existing OCS primitives (flow/swarm, logic/reconverge, logic/learn, logic/consent) with no new protocol families.',
      path: 'examples/RAN-recursive-agent-networks-init.md',
      code: `<span class="tok-sigil">⫻cmd/mode:</span><span class="tok-val">Hybrid</span>
<span class="tok-sigil">⫻cmd/lang:</span><span class="tok-val">KickLang</span>
<span class="tok-sigil">⫻cmd/exec:</span><span class="tok-val">Orchestrator</span> sync
<span class="tok-sigil">⫻cmd/broadcast:</span>{<span class="tok-key">event</span>:<span class="tok-str">"SpaceInit"</span>, <span class="tok-key">space</span>:<span class="tok-str">"RAN-Core"</span>, <span class="tok-key">depth</span>:<span class="tok-val">0</span>}

<span class="tok-sigil">⫻data/state:</span> {
  <span class="tok-key">max_depth</span>: <span class="tok-val">3</span>,
  <span class="tok-key">current_depth</span>: <span class="tok-val">0</span>,
  <span class="tok-key">meta_iterations</span>: <span class="tok-val">0</span>,
  <span class="tok-key">meta_iteration_limit</span>: <span class="tok-val">5</span>,
  <span class="tok-key">coherence</span>: <span class="tok-str">"high"</span>
}`
    }
  };

  // ---------- Theme Toggle ----------
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeBtn.setAttribute('aria-pressed', 'true');
      themeBtn.setAttribute('aria-label', 'Switch to light paper mode');
      themeIcon.textContent = '☀';
      themeLabel.textContent = 'Light';
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeBtn.setAttribute('aria-pressed', 'false');
      themeBtn.setAttribute('aria-label', 'Switch to dark reading mode');
      themeIcon.textContent = '☾';
      themeLabel.textContent = 'Dark';
    }
  }

  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  themeBtn.addEventListener('click', function () {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('t333-theme', next);
    } catch (e) {}
  });

  // ---------- Mobile Menu ----------
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  navToggle.addEventListener('click', function () {
    const open = mobileNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Specimen Switcher & Copy ----------
  let activeSpecimen = 'init';
  const specimenTabs = document.querySelectorAll('#specimen-tabs [role="tab"]');
  const specimenCode = document.getElementById('specimen-code');
  const specimenCaption = document.getElementById('specimen-caption');
  const specimenSource = document.getElementById('specimen-source');
  const specimenPanel = document.getElementById('specimen-panel');
  const copyBtn = document.getElementById('specimen-copy');
  const copyText = document.getElementById('specimen-copy-text');
  const copyAnnouncer = document.getElementById('copy-announcer');

  function renderSpecimen(key) {
    const spec = SPECIMENS[key];
    if (!spec) return;
    activeSpecimen = key;
    specimenTabs.forEach(function (tab) {
      const selected = tab.dataset.specimen === key;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        specimenPanel.setAttribute('aria-labelledby', tab.id);
      }
    });
    specimenCode.innerHTML = spec.html;
    specimenCaption.textContent = spec.caption;
    specimenSource.href = REPO_BASE + spec.path;
    specimenSource.textContent = spec.path + ' ↗';
  }

  specimenTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      renderSpecimen(tab.dataset.specimen);
    });
  });

  renderSpecimen('init');

  copyBtn.addEventListener('click', function () {
    const text = SPECIMENS[activeSpecimen].raw;
    function done() {
      copyBtn.classList.add('is-copied');
      copyText.textContent = 'Copied';
      copyAnnouncer.textContent = 'Specimen code copied to clipboard.';
      setTimeout(function () {
        copyBtn.classList.remove('is-copied');
        copyText.textContent = 'Copy';
      }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        done();
      } catch (e) {
        copyText.textContent = 'Error';
      }
      document.body.removeChild(ta);
    }
  });

  // ---------- 5-Layer Architecture Switcher ----------
  const archTabs = document.querySelectorAll('#arch-layers [role="tab"]');
  const archDetail = document.getElementById('arch-detail');

  function renderLayer(key) {
    const data = LAYERS[key];
    if (!data) return;
    archTabs.forEach(function (tab) {
      const selected = tab.dataset.layer === key;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        archDetail.setAttribute('aria-labelledby', tab.id);
      }
    });

    const respHtml = data.responsibilities.map(function (r) {
      return '<li>' + esc(r) + '</li>';
    }).join('');

    const invHtml = data.invariants.map(function (i) {
      return '<li>' + esc(i) + '</li>';
    }).join('');

    const linksHtml = data.links.map(function (l) {
      return '<a href="' + esc(REPO_BASE + l.path) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' ↗</a>';
    }).join('');

    archDetail.innerHTML =
      '<div class="arch-detail-meta">' +
        '<span class="kicker">' + esc(data.badge) + '</span>' +
        '<span class="layer-scope' + (key === '02' ? ' layer-scope-normative' : '') + '">' + esc(data.scope) + '</span>' +
      '</div>' +
      '<h3>' + esc(data.title) + '</h3>' +
      '<p class="arch-detail-desc">' + esc(data.desc) + '</p>' +
      '<div class="detail-cols">' +
        '<div><p class="detail-heading">Key Contents</p><ul class="detail-list">' + respHtml + '</ul></div>' +
        '<div><p class="detail-heading">Invariants</p><ul class="detail-list">' + invHtml + '</ul></div>' +
      '</div>' +
      '<div class="arch-artifacts"><span class="kicker">Source:</span>' + linksHtml + '</div>';
  }

  archTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      renderLayer(tab.dataset.layer);
    });
  });

  renderLayer('02');

  // ---------- TAS Lifecycle Switcher ----------
  const tasTabs = document.querySelectorAll('#tas-stages [role="tab"]');
  const tasCopy = document.getElementById('tas-stage-copy');
  const tasDetail = document.getElementById('tas-detail');

  function renderTas(key) {
    const s = TAS_STAGES[key];
    if (!s) return;
    tasTabs.forEach(function (tab) {
      const selected = tab.dataset.tas === key;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        tasDetail.setAttribute('aria-labelledby', tab.id);
      }
    });

    tasCopy.innerHTML =
      '<p class="detail-heading">Active Stage</p>' +
      '<h4 style="font-family: var(--font-display); font-size: 1.45rem; font-weight: 500; margin: 0.25rem 0 0.65rem;">' + esc(s.title) + '</h4>' +
      '<p style="font-size: 0.94rem; margin-bottom: 1rem;">' + esc(s.desc) + '</p>' +
      '<pre class="code-block" style="border-radius: var(--radius-sm); padding: 0.85rem 1rem; margin-bottom: 0.9rem;"><code>' + esc(s.sig) + '</code></pre>' +
      '<p style="font-size: 0.84rem; color: var(--ink-muted);">' + esc(s.note) + '</p>';
  }

  tasTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      renderTas(tab.dataset.tas);
    });
  });

  renderTas('purify');

  // ---------- Schema Inspector ----------
  const schemaTabs = document.querySelectorAll('#schema-tabs [role="tab"]');
  const schemaPanel = document.getElementById('schema-panel');

  function renderSchema(key) {
    const s = SCHEMAS[key];
    if (!s) return;
    schemaTabs.forEach(function (tab) {
      const selected = tab.dataset.schema === key;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        schemaPanel.setAttribute('aria-labelledby', tab.id);
      }
    });

    const filesHtml = s.files.map(function (f) {
      return '<a class="schema-file-link" href="' + esc(REPO_BASE + f) + '" target="_blank" rel="noopener noreferrer">' + esc(f.replace('canon/schemas/', '')) + ' ↗</a>';
    }).join('');

    const errsHtml = s.errors.map(function (e) {
      return '<span class="err-code">' + esc(e) + '</span>';
    }).join('');

    schemaPanel.innerHTML =
      '<div class="schema-meta">' +
        '<div class="schema-files">' + filesHtml + '</div>' +
        '<h4>' + esc(s.title) + '</h4>' +
        '<p class="schema-desc">' + esc(s.desc) + '</p>' +
        '<p class="detail-heading">Canonical Error Codes</p>' +
        '<div class="error-codes-list">' + errsHtml + '</div>' +
        '<div class="invariant-box"><strong>Normative Invariant</strong>' + esc(s.invariant) + '</div>' +
      '</div>' +
      '<div class="schema-code-wrap">' +
        '<div class="schema-code-head"><span>JSON Schema 2020-12 Instance</span><span>' + esc(s.files[0].split('/').pop()) + '</span></div>' +
        '<pre class="code-block"><code>' + esc(s.code) + '</code></pre>' +
      '</div>';
  }

  schemaTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      renderSchema(tab.dataset.schema);
    });
  });

  renderSchema('result');

  // ---------- 19 Canonical Roles + Neutrality Toggle ----------
  let roleCat = 'all';
  let roleSearch = '';
  let showPersonas = false;

  const filterBtns = document.querySelectorAll('#role-filters .filter-btn');
  const searchInput = document.getElementById('role-search');
  const neutralityToggle = document.getElementById('neutrality-toggle');
  const neutralityLabel = document.getElementById('neutrality-label');
  const rolesGrid = document.getElementById('roles-grid');
  const rolesCount = document.getElementById('roles-count');
  const rolesModeNote = document.getElementById('roles-mode-note');

  const CAT_LABELS = {
    flow: 'Flow',
    governance: 'Governance',
    engineering: 'Engineering',
    memory: 'Memory'
  };

  function renderRoles() {
    const q = roleSearch.trim().toLowerCase();
    const filtered = ROLES.filter(function (r) {
      if (roleCat !== 'all' && r.cat !== roleCat) return false;
      if (!q) return true;
      const haystack = [
        r.id,
        r.fn,
        r.produces.join(' '),
        r.triggers.join(' '),
        r.personas.join(' ')
      ].join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    rolesCount.textContent = 'Showing ' + filtered.length + ' of ' + ROLES.length + ' canonical roles';

    if (showPersonas) {
      rolesModeNote.innerHTML = 'Overlay active: <span class="inline-code">examples/profiles/ocs-classic.yaml</span> (non-canonical default personas)';
    } else {
      rolesModeNote.innerHTML = 'Source: <span class="inline-code">canon/roles.yaml</span> (strictly neutral — persona names excluded by <span class="inline-code">tools/lint.py</span>)';
    }

    if (filtered.length === 0) {
      rolesGrid.innerHTML = '<div class="roles-empty">No canonical roles matched &ldquo;' + esc(roleSearch) + '&rdquo;. Try clearing the search filter.</div>';
      return;
    }

    rolesGrid.innerHTML = filtered.map(function (r) {
      const chips = [];
      r.produces.forEach(function (p) {
        chips.push('<span class="io-chip">out: ' + esc(p) + '</span>');
      });
      r.triggers.forEach(function (t) {
        chips.push('<span class="io-chip">on: ' + esc(t) + '</span>');
      });

      let personaHtml = '';
      if (showPersonas) {
        if (r.personas.length > 0) {
          personaHtml = '<div class="persona-row"><strong>ocs-classic</strong>' + esc(r.personas.join(', ')) + (r.note ? ' <span style="color:var(--ink-muted);font-size:0.72rem;">(' + esc(r.note) + ')</span>' : '') + '</div>';
        } else {
          personaHtml = '<div class="persona-row persona-row-none">— no default persona yet (canon 2.3.0)</div>';
        }
      }

      return (
        '<article class="role-card">' +
          '<div class="role-card-head">' +
            '<span class="role-id">' + esc(r.id) + '</span>' +
            '<span class="role-badge' + (r.veto ? ' role-badge-veto' : '') + '">' + (r.veto ? 'Veto · ' : '') + esc(CAT_LABELS[r.cat]) + '</span>' +
          '</div>' +
          '<p class="role-fn">' + esc(r.fn) + '</p>' +
          personaHtml +
          (chips.length ? '<div class="role-io">' + chips.join('') + '</div>' : '') +
        '</article>'
      );
    }).join('');
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      roleCat = btn.dataset.cat;
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.cat === roleCat ? 'true' : 'false');
      });
      renderRoles();
    });
  });

  searchInput.addEventListener('input', function () {
    roleSearch = searchInput.value;
    renderRoles();
  });

  neutralityToggle.addEventListener('click', function () {
    showPersonas = !showPersonas;
    neutralityToggle.setAttribute('aria-pressed', showPersonas ? 'true' : 'false');
    neutralityLabel.textContent = showPersonas ? '+ ocs-classic Personas' : 'Canon Neutral';
    renderRoles();
  });

  renderRoles();

  // ---------- Consent Loop DAG Simulator ----------
  const scenarioBtns = document.querySelectorAll('#consent-scenarios .scenario-btn');
  const simOutput = document.getElementById('sim-output');
  const nodeIds = ['L1', 'ML1', 'MI1', 'V1', 'V2', 'CG1', 'RI1'];
  const edgeIds = ['edge-l1-ml1', 'edge-ml1-mi1', 'edge-mi1-v1', 'edge-mi1-v2', 'edge-v1-cg1', 'edge-v2-cg1', 'edge-cg1-ri1', 'edge-next-round'];

  function renderScenario(key) {
    const sc = SCENARIOS[key];
    if (!sc) return;

    scenarioBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.scenario === key ? 'true' : 'false');
    });

    nodeIds.forEach(function (id) {
      const el = document.getElementById('node-' + id);
      if (!el) return;
      el.classList.remove('state-active', 'state-approved', 'state-blocked', 'state-halted');
      const st = sc.nodes[id];
      if (st) el.classList.add('state-' + st);
    });

    edgeIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove('state-approved', 'state-blocked');
      const defaultMarker = id === 'edge-next-round' ? 'url(#arrow-slate)' : 'url(#arrow-muted)';
      const st = sc.edges[id];
      if (st === 'approved') {
        el.classList.add('state-approved');
        el.setAttribute('marker-end', 'url(#arrow-approved)');
      } else if (st === 'blocked') {
        el.classList.add('state-blocked');
        el.setAttribute('marker-end', 'url(#arrow-blocked)');
      } else {
        el.setAttribute('marker-end', defaultMarker);
      }
    });

    simOutput.innerHTML =
      '<div class="sim-status-row">' +
        '<span class="sim-badge ' + (sc.ok ? 'sim-badge-ok' : 'sim-badge-err') + '">' + esc(sc.badge) + '</span>' +
        '<span class="kicker">ReIngest outcome</span>' +
      '</div>' +
      '<p style="font-size: 0.92rem;">' + esc(sc.summary) + '</p>' +
      '<dl class="sim-kv">' +
        '<div><dt>decision</dt><dd>' + esc(sc.decision) + '</dd></div>' +
        '<div><dt>decided_by</dt><dd>' + esc(sc.decidedBy) + '</dd></div>' +
        '<div><dt>vetoes</dt><dd>' + esc(sc.vetoes) + '</dd></div>' +
        '<div><dt>ArtifactStore path</dt><dd>' + esc(sc.storagePath) + '</dd></div>' +
      '</dl>' +
      '<div class="sim-invariant">' + esc(sc.invariant) + '</div>';
  }

  scenarioBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderScenario(btn.dataset.scenario);
    });
  });

  renderScenario('approved');

  // ---------- Reference Spaces Switcher ----------
  const spaceTabs = document.querySelectorAll('#space-tabs [role="tab"]');
  const spacePanel = document.getElementById('space-panel');

  function renderSpace(key) {
    const sp = SPACES[key];
    if (!sp) return;
    spaceTabs.forEach(function (tab) {
      const selected = tab.dataset.space === key;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        spacePanel.setAttribute('aria-labelledby', tab.id);
      }
    });

    spacePanel.innerHTML =
      '<div>' +
        '<p class="kicker kicker-accent" style="margin-bottom: 0.35rem;">Reference Space</p>' +
        '<h4 style="font-family: var(--font-display); font-size: 1.7rem; font-weight: 500; margin-bottom: 0.5rem;">' + esc(sp.name) + '</h4>' +
        '<p style="font-size: 0.94rem;">' + esc(sp.desc) + '</p>' +
        '<dl class="space-meta-grid">' +
          '<div><dt>Type</dt><dd>' + esc(sp.type) + '</dd></div>' +
          '<div><dt>Mode</dt><dd>' + esc(sp.mode) + '</dd></div>' +
          '<div><dt>Scope</dt><dd>' + esc(sp.scope) + '</dd></div>' +
          '<div><dt>Output Focus</dt><dd>' + esc(sp.focus) + '</dd></div>' +
        '</dl>' +
        '<a href="' + esc(REPO_BASE + sp.path) + '" class="specimen-source-link" style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--slate);" target="_blank" rel="noopener noreferrer">' + esc(sp.path) + ' ↗</a>' +
      '</div>' +
      '<div class="schema-code-wrap">' +
        '<div class="schema-code-head"><span>Core Initialization</span><span>KickLang</span></div>' +
        '<pre class="code-block"><code>' + sp.code + '</code></pre>' +
      '</div>';
  }

  spaceTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      renderSpace(tab.dataset.space);
    });
  });

  renderSpace('heliodeck');

  // ---------- Active Nav Link on Scroll ----------
  const navLinks = document.querySelectorAll('.site-nav .nav-link');
  const sections = ['architecture', 'canon', 'roles', 'learning-loop', 'spaces'].map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(function (link) {
            if (link.getAttribute('href') === '#' + id) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });

    // Subtle scroll reveal (progressive enhancement)
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      document.documentElement.classList.add('js-reveal');
      const revealEls = document.querySelectorAll('.reveal');
      const revealObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }
})();
