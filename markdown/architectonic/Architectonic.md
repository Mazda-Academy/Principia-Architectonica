# Architectonic

First Principles of Architectonics

## 00 · PRIMITIVES

```
R : Field
p : Pos    T : Pos → Int    C : Pos → Ext
Ω : Int × Ext → World
H : S → X → Rel    D : Rel → Attitude    V : S → X → Worth    Telos : S → Rel
Λ : S → X → Form
V_aes : S → X → Worth
Ψ : Sing × Sing → State
A : Agent    Deed : A → World    Bind : Maxim → Prop
G : Maxim → Features    ~_G : Case → Case → Prop
Sorts: Pos position; Int interior; Ext exterior; World enacted world; S standpoint (Valuer/Lover/Subject by branch); X bearer-kind; Rel having-relation; Attitude pro-attitude; Worth worth-form; Form pure form; Sing singularity; State intensive outcome; Agent deliberating subject; Maxim practical principle; Prop proposition; Features relevance ground; Case positioned case
```

## 01 · STRUCTURE

### ONTOLOGY

```
R : Field
Obj(R) : Positions    Mor(R) : Relations
Φ_R : 1 → R_R    R_R := sheaf(A ↦ C^∞_R(A, ℝ))
E_R := {(u,v) | ∫_{γ_{u→v}} ‖Φ_R(x)‖² dx > θ_R}

Axiom 1 (Rational Topos). R is a Grothendieck topos.
Axiom 2 (Smooth Topos). R carries smooth structure via F_R : Man_R → R.
Axiom 3 (Stationary rational action). S_R[Φ_R] = ∫(‖∂_R Φ_R‖² + (λ_R/2)‖Φ_R‖⁴)dV_R stationary under variation in Φ_R.
Axiom 4 (Stationary inferential action). S_R[Φ_R] = ∫½∂_{μR}Φ_R ∂^μ_R Φ_R dV_R stationary under variation in Φ_R.
Axiom 5 (Boundary). κ_R(S) ≠ ∅ ⇔ S ≠ ∅ ∧ S ≠ R; κ_R(κ_R(S)) ⊆ S.
Axiom 6 (Polarity). distinct u,v ⇒ D_Ruv ≠ 0 ∨ alternating-sign chain.
Axiom 7 (Valence). Δ_R V_R = 0 off nodes; Δ_R V_R = ρ_R at nodes.
Axiom 8 (Stationary structural action). S_R[g_R] = ∫(R_R − 2V_R)dvol_R stationary under variation in g_R.
Axiom 9 (Emanation cover). Δ_R = ⋃S ∪ ⋃_{S≠T} κ_R(S) ∩ κ_R(T).
Axiom 10 (Stabilization). finite-period oscillator ⇒ contained structure.
Axiom 11 (Collapse). X^S ⇒ X_? : fundamental transformation.
Axiom 12 (Enrichment). ν_R ← ν_R^enh; converges to Δ_R.
Axiom 13 (Position). ⌐⌐p = p : crossing twice returns the value crossed.
Axiom 14 (Calling). ⌐p ⌐p = ⌐p : same indication twice in one space is one indication.

Definition 1 (Line). R_R := sheaf(A ↦ C^∞_R(A, ℝ)).
Definition 2 (Field). Φ_R : 1 → R_R; density ‖Φ_R(x)‖².
Definition 3 (Edges). E_R as above under the threshold condition.
Definition 4 (Closure). closed ⇔ E_R = E_R^*; maximal fixed point of Ψ_R(P) = P ∪ (P∘P).
Definition 5 (Mathesis). Δ_R = (Φ_R, G_R) : static field.
Definition 6 (Logos). coalgebra (X_R, δ_R : X_R → F_R(X_R)) : inferential dynamics.
Definition 7 (Flow). L : R×R → R; w_R(e,t) = w_{R0}(e)cos(ω_{Re}t + φ_{Re}).
Definition 8 (Topos). harmonization of Mathesis × Logos : cut = translation stasis↔traversal.
Definition 9 (Boundary). κ_R(S) = {v ∈ R∖S | ∃u ∈ S : (u,v) ∈ E_R}.
Definition 10 (Interface). t_{RS} : κ_R(S) → κ_R(R∖S); t_{Ruv} = ∫_u^v ∇_R Φ_R·dx.
Definition 11 (Node). v := equivalence class of incident morphisms.
Definition 12 (Polarity). w_R(f) = −w_R(f^{−1}); D_R = ½(A_R − A_R^T).
Definition 13 (Valence). V_R(v) = Σ_u A_{Rvu}; (∇_R V_R)(v) = Σ_{u∈N(v)}(V_R(u) − V_R(v)).
Definition 14 (Barrier). minimal cut B ⊆ V_R : κ_R(B) = B.
Definition 15 (Path). sequence of edges v→w; Γ_R(v,w).
Definition 16 (Antinomy zone). C_R = κ_R(S)∩κ_R(T) : ∇_R V_{RS}·∇_R V_{RT} negative.
Definition 17 (Memory). M_{Rv} = ∫_{κ_R(v)} ∇_R V_R ⊗ ∇_R V_R dq.
Definition 18 (Metric). g_R = g_{R0} + ε_R Σ_v M_{Rv} δ_v.
Definition 19 (Emanation). E_R(Δ_R) = {S ⊂ Δ_R | S maximal proper, κ_R(S) ≠ ∅}.
Definition 20 (Oscillator). (ν_R, π_R, ν_R); dρ_R(v,t)/dt = α_R(ρ_{R0} − ρ_R(v,t))sin(ω_R t).
Definition 21 (Movement). X_R(m) = −∇_R V_R(m); ∇_{γ̇_R}γ̇_R = −∇_R V_R(γ_R).
Definition 22 (Containment). C contained ⇔ connected, κ_R(C) finite non-empty, ⟨V_R⟩_C above ⟨V_R⟩_{Δ_R∖C}.
Definition 23 (Iteration). X^n = {(X_1…X_n) | X_i ≅ X, EC(X_i,X_{i+1})}.
Definition 24 (Expansion). X^S = {X_σ | σ ∈ S}; S sampled permutations, O(k log k).
Definition 25 (Kinetic Equilibrium). dM_{Rv}/dt = α_{Rv}J_{Rv} − β_{Rv}M_{Rv}; J_{Rv} = ∫_{κ_R(v)} X^?_R·dκ_R.
Definition 26 (Core). X_{R?} = ∩_{σ∈S} conv{c_{Ri_{σ(1)}}…c_{Ri_{σ(k)}}}.
Definition 27 (Deconstruction). neg_R X = κ_R^{−1}(κ_R(X)) ⊕ M_R; M_R = ∫_{X_{R?}} ∇_R V_R ⊗ ∇_R V_R dq.
Definition 28 (Enhanced Seed).
Definition 29 (Telos). Δ_R^* ≅ Δ_R ∧ Aut(Δ_R^*) = {id}.
Definition 30 (Distinction). cut separating marked from unmarked side : every formal object as marked distinction.
Definition 31 (Indication). pointing at the marked side : that which can be operated upon.
Definition 32 (Reentry). distinction ↺ its own indication : form re-entering the form it drew; iterated, eigenbehavior.
Definition 33 (Mark). ⌐ encloses a region : enclosed side marked, remainder unmarked.
Definition 34 (Cross). ⌐p : p enclosed — crossing into the marked side indicated.

Theorem 1 (Giraud). Γ ⊢ R ⊨ finite limits · Cartesian closure · Ω_R classifier : pointwise limits, sheafified Hom, sieves.
Theorem 2 (Smooth). Γ ⊢ SD_R smooth ∧ F_R preserves : R smooth.
Theorem 3 (Derivative). Γ ⊢ d_R : R_R → Ω¹_R : difference-quotient limit via infinitesimals.
Theorem 4 (Rational field equation). Γ ⊢ □_R Φ_R + λ_R ‖Φ_R‖² Φ_R = 0 : Euler-Lagrange variation of the Axiom 3 action in Φ_R.
Theorem 5 (Fixed point). Γ ⊢ ∃! Δ_R = (Φ_R, G_R) : PDE existence-uniqueness + convergence (Axiom 12) + Banach limit; Axiom 5 short-circuits length-2 paths, closure preserves threshold ⇒ maximal among embeddable.
Theorem 6 (Mathesis). Γ ⊢ Mathesis ⊨ Ω_R : configurations embed in G_R (Theorem 5), subobjects of Δ_R, there classified.
Theorem 7 (Inferential wave equation). Γ ⊢ ∂²Φ_R/∂t² = c_R² ∇_R² Φ_R : Euler-Lagrange variation of the Axiom 4 action in Φ_R; □_R Φ_R = 0.
Theorem 8 (Oscillation). Γ ⊢ non-isolated object : ≥1 oscillatory cycle; every edge an oscillator.
Theorem 9 (Cut symmetry). Γ ⊢ ‖κ_R(S)‖ = ‖κ_R(R∖S)‖ when finite : ‖·‖ orientation-free flux through one interface; boundary symmetry.
Theorem 10 (Identity). Γ ⊢ v = w ⇔ identical morphism profiles : node is its incident class (Definition 11); Yoneda.
Theorem 11 (Minimal cut). Γ ⊢ finite connected topos : minimal cut exists; paths-cut intersection.
Theorem 12 (Path-edge). Γ ⊢ Γ_R(v,w) ≠ ∅ ⇔ edge v→w : transitive closure.
Theorem 13 (Bifurcation). Γ ⊢ antinomy zone : opposing gradients force transverse saddle, nondegenerate saddle carries negative det : Poincaré-Hopf.
Theorem 14 (Einstein equation of structure). Γ ⊢ Ric(g_R) − ½ R_R g_R = ∇_R dV_R : variation of the Axiom 8 action in g_R; Ric − ½R_R g_R from R_R, ∇_R dV_R from V_R.
Theorem 15 (Geometry-valence). Γ ⊢ geometry ⇄ valence gradients : mutual dependence; g_R fixes ∇_R/dvol_R, V_R sources curvature (Axiom 8).
Theorem 16 (Oscillator membership). Γ ⊢ non-isolated node : ≥1 oscillator; edge + wave equation.
Theorem 17 (Incompleteness). Γ ⊢ finite S ⊂ Δ_R : whole access dissolves boundary; access ⇒ E_S = E_R ⇒ κ_R(Δ_R) = ∅ ⊥ node existence.
Theorem 18 (Gradient). Γ ⊢ incompleteness : non-zero valence gradient at boundary; path to complement ⇒ non-constant valence.
Theorem 19 (Iteration). Γ ⊢ X contained : X^n ∀n : induction, EC preserved.
Theorem 20 (Chain). Γ ⊢ k ≥ 3 : X^S connected chain of EC copies : monotone subsequence orders copies (Erdős–Szekeres); sampling preserves topology.
Theorem 21 (Solution). Γ ⊢ M_{Rv}(t) = M_{Rv}(0)e^{−β_{Rv}t} + α_{Rv}∫_0^t e^{−β_{Rv}(t−τ)}J_{Rv}(τ)dτ : direct integration.
Theorem 22 (Core). Γ ⊢ core non-empty : finite family (Definition 24); Helly.
Theorem 23 (Deconstruction). Γ ⊢ neg_R X subobject, enhanced metric; memory integrated ⇒ neg²_R X = X; fixed points boundary-less, Mathesis alone.
Theorem 24 (Convergence). Γ ⊢ sequence → Δ_R : Gaussian trace contraction, Banach.
Theorem 25 (Cycle). Γ ⊢ ν_R → ω_R → π_R → κ_R → X^n → X^S → X_{R?} → ν_R^enh : monad; adjunction composition.
Theorem 26 (Telos). Γ ⊢ Mathesis already the telos : rational topos axiom.
Theorem 27 (Consistency). Γ ⊢ site with transitive edges (Axiom 5) + model(C_R, J_R) ⊨ Axioms 1–12.
Theorem 28 (Eigenbehavior). Γ ⊢ reentry iterated : stable form without final content; absoluteness as invariance across drawings.
Theorem 29 (Evaluation). Γ ⊢ expression without self-containment : finite evaluation to marked or unmarked by Axioms 13–14.
```

### EPISTEMOLOGY

```
N : Node    receptive(N) : Prop
Influx(N) ::= Formal(N) | Sensible(N)
traverse : Formal → Derivation
synthesize : Sensible × Manifold → Order
Sorts: Manifold given multiplicity; Order synthesized arrangement; Derivation traversed conclusion.

Axiom 1 (Restriction). finitude : bounded locus + receptive affection + succession undergone from within, never surveyed from without.
Axiom 2 (Measure). boundedness compels extensive measure; affection compels intensive degree; undergone succession compels irreversible order; positing from within compels modal status.
Axiom 3 (Co-constitution). the universal is nothing actual except as modulated at finite loci; the field temporalizes itself only through nodes.

Definition (Quantity). combinatorial exploration undergone as successive apprehension : Unity, Plurality, Totality as extensive measure of necessity.
Definition (Quality). valence gradients undergone as receptive affection : Reality, Negation, Limitation as degree, absence, bound of necessity.
Definition (Relation). containment, asymmetry, harmonization undergone in coexisting and successive appearances : Substance as permanence, Causality as irreversible sequence, Community as reciprocal determination of necessity.
Definition (Modality). kinetic equilibrium undergone from within : Possibility as thinkable configuration, Existence as boundary reception, Necessity as full harmonization.

Theorem 1 (Causality). Γ ⊢ inferential asymmetry at a locus that cannot traverse succession both ways : law-governed sequence.
Theorem 2 (Single continuum). Γ ⊢ universal determinants + sensible restriction : one field, two instances.
Theorem 3 (Finitude). Γ ⊢ S ⊂ Δ_R finite : S cannot access the whole without dissolving its boundary; succession is undergone irreversibly at S.
Theorem 4 (Completion). Γ ⊢ objective experience : confirmation and completion of the grammar at once.
```

## 02 · BRANCHES

### ONTICS

```
i : Pos → Int := T(p)    e : Pos → Ext := C(p)
Ω : Int × Ext → World
Sorts: Pair subject-object pair; Residue joint-emergence remainder; Node maintaining position; Subject transparency locus; Influx boundary crossing; Coordination joint stabilization; Life, Consciousness, Sign, Language : ascent levels.

Axiom 1 (Field). complementary poles; each generated with the other, neither from itself alone.
Axiom 2 (Position). standings toward each differentiate jointly.
Axiom 3 (Boundary). position regulates its own permeability; collapse → dissolve; seal → blind.
Axiom 4 (Coupling). transparency × configuration co-determine across recurrent cycles.
Axiom 5 (Enaction). Ω_t sustains articulation; Ω_t → Ω_{t+1} re-enacted each cycle.

Origination : Pair → Residue
Living : Node → Subject
Sense₁(Influx) := significance for continuance.
Sense₂(Influx) := significance for the self under identity.
Ascent : Life → Consciousness → Sign → Language := each level presupposes the former.
Couple : Pos × Pos → Coordination
Ω(i,e) → i  := transparency without configuration.
Ω(i,e) → e  := configuration without position.

Definition (Position). locus defined exhaustively by its relations : fixed by morphisms in and out, nothing beneath (Yoneda).
Definition (Exteriority). positional field configured outwardly : arrangement, composition, causal linkage; situation before position.
Definition (Interiority). same field turned back : rendering-transparent taken up as experience.
Definition (Enaction). mediation unifying both : interior reshapes configuration, influx reshapes transparency; absent present as available through movement.
Definition (Design). end made determinate — given by formation or adopted by choice, carried by craft where made; judging ascends — continuance, formation, deliberation, fittingness, bound taste.
Definition (Need). maintenance as needful intake : norms bind by possible loss; freedom emerges with need.

Theorem 1 (Collapse). Γ ⊢ reduction to either pole : annihilates articulation.
Theorem 2 (Productivity). Γ ⊢ interior × exterior collision : higher-order articulation preserving both.
Theorem 3 (Drift). Γ ⊢ organism × medium drift jointly across generations : viable pathways, no optimal terminus.

Prediction 1 (Covariance). transparency × configuration covary under coupling, decouple when broken.
Test: By Axiom 4. Persistent covariance failure counts against enaction as applied there.
Prediction 2 (Boundary). restriction shifts both poles together.
Test: By Axioms 3-4. What cannot arrive from the exterior cannot become transparent within; unilateral shifts count against.
Prediction 3 (Depth-transparency). greater depth sustains richer interiority across time.
Test: By Definitions and Axiom 4. Depth without transparency, or transparency sustained while configuration is held fixed and coupling broken, counts against.
Prediction 4 (Origination). world-deprivation collapses subject; subject-deprivation dissolves world.
Test: By Axiom 2. Sustained loss of influx degrading transparency, or sustained loss of regulation dissolving configuration, is required; absence counts against.
Prediction 5 (Participation). coupled positions generate coordinations no participant shows alone.
Test: Shared salience and joint navigation present under coupling and gone with its dissolution is required; persistence after dissolution counts against.
```

### PHENOMENOLOGY

```
U : Undergoing    Aw : Awareness    Wi : Will    Co : Consciousness
Sorts: Presence lived-through presence; Direction tending of undergoing; Unity oneness of disclosure and direction; For-whom primitive dative of appearing; Horizon just-past and about-to within the now.

Axiom 1 (Self-givenness). I am : undergoing given to itself as the one undergoing, affecting itself without distance, lived through rather than inferred.

Definition (Awareness). disclosure-to : field present to locus; presence lived, inference after; horizon of co-givenness; attuned, mattering before measuring.
Definition (Will). direction-from : undergoing as tending; attention turned, held, released; can before think.
Definition (Consciousness). awareness and will as one undergoing : poles of a single presence.
Definition (Mineness). for-whom : given in undergoing, pre-reflective, found not founded; neither ego (constituted after) nor organism (configuration lived from within, toucher-touched in one); at issue for itself.
Definition (Living present). retention-impression-protention in one presence : succession undergone as succession.
Definition (Intentionality). of-structure : every undergoing of something; empty intending vs fulfilling arrival; disappointment refuses.
Definition (Other). appresentation : other's undergoing co-given, never lived through; confirmed in interaction, never possessed.
Definition (Horizon). co-given background : unshown sides and unthemed surroundings anticipated as what movement would disclose.
Definition (Attunement). mattering before measuring : mood neither inside nor outside but the world's way of being met.
Definition (Attention). turning-holding-releasing : can before think; what arrives does not decide what is made of it.
Definition (Retention). just-past held within now : what sounded retained while the next comes.
Definition (Protention). about-to awaited within now : meaning running ahead of arrival.
Definition (Fulfillment). arrival confirming intending : anticipated disclosed through movement; disappointment refusing it.
F(I, A) := A confirming I through movement; disappointment := A refusing I.
Definition (Eliminativism). denies undergoing : all mechanism. Defeat : exhibit undergoing in the denying.
Definition (Construction). denies arrival : all made. Defeat : exhibit sensing before making.
Definition (Instantaneism). denies living present : instant-slices. Defeat : exhibit succession undergone as succession.

Theorem 1 (Performative). Γ ⊢ denial of undergoing undergone : content refuted by performance.
Theorem 2 (Priority). Γ ⊢ presence before report : inference presupposes lived presence.
Theorem 3 (Revision). Γ ⊢ disappointment revises intending : empty against fulfilling, anticipated against disclosed.
Theorem 4 (Limit). Γ ⊢ description ends at object : fixed as object, undergoing ceases.
```

### AXIOLOGY

```
S : Valuer    X : Bearer-kind    x : Bearer    W : Complex bearer    H : S → X → Rel    D : Rel → Attitude    V : S → X → Worth    Telos : S → Rel    I : Bearerⁿ → Worth

Axiom 1 (Value). V(S,x) := D(H(S,x)).
Axiom 2 (Modes). V_ret := H ∧ D(keep H); V_acq := ¬H ∧ D(obtain H); V_aug := H ∧ D(H⁺).
Axiom 3 (Fittingness). D_fit(H(S,x)) := coherence ∧ acquaintance ∧ integrity of formation.
Axiom 4 (Composition). V(S,W) := Σᵢ V(S,xᵢ) + I(x₁…xₙ).

Definition (Negative value). H(S,x) → ¬H(S,x), with lack/avoidance/elimination/non-loss counterparts.
Definition (Mediation). H(S,x) → H(S,y), valued through another valued having-relation.
Definition (Comparison). x ≻_S y := x holds the stronger place in S's desire-structure.
Definition (Telos). Telos(S) := adopted H as orienting end — set by formation or adopted by choice.
Functor (BioReal). modes × mediation → regulated access : preserves retention/acquisition/augmentation, direct/mediated.
Functor (PsyReal). modes × mediation → lived desire : preserves modes, direct/mediated.

Theorem 1 (Augmentation consistency). Γ ⊢ retention + acquisition under one bearer : consistent.
Theorem 2 (Single-failure defeat). Γ ⊢ desire meeting two marks, failing third : not fitting.
Theorem 3 (Inducement exclusion). Γ ⊢ payment/advantage/penalty : do not make desire fitting.
Theorem 4 (Non-additivity). Γ ⊢ parts fixed, whole risen/fallen : movement of I alone.
```

### BIOLOGY

```
M : Morphospace    D : Development    O : Organism
Sorts: Boundary membrane threshold; Position form-place; Stage succession-place; Lineage descent line; Variation departure from inheritance; Function work of a part in the whole.

Axiom 1 (Maintenance). the living maintains itself as one configuration within morphospace through irreversible development; neither pole generates the other alone.
M(O) := regulation sustained → whole persists; regulation abolished → whole ceases with parts persisting.

Definition (Morphospace). space of possible organic forms; the actual never the whole of the possible.
Definition (Development). irreversible succession seed → maturity → dissolution; enacted, not unfolded.
Definition (Organism). morphospace position held through developmental traversal; boundary held against dissolution and open to influx.
Definition (Organization). invariant relations among production processes : preserved while structure changes, or the unity ceases.
Definition (Structure). concrete realization at a moment : components taken up, transformed, discarded under preserved organization.
Definition (Mechanism). denies Organism : whole as chemistry, maintenance as appearance. Defeat : exhibit maintenance doing work no part does alone.
Definition (Fixity). denies Evolution : types immutable, morphospace frozen. Defeat : exhibit lineage drift across generations.
Definition (Chance). denies Function : form as accident, no work anywhere. Defeat : exhibit the part whose removal collapses the whole.

Theorem 1 (Boundary). Γ ⊢ boundary held both ways : pure closure starves, pure openness dissolves.
Theorem 2 (Inheritance). Γ ⊢ surroundings constructed persist : development undergone in a world partly made.
Theorem 3 (Bias). Γ ⊢ ontogeny filters variation : development biases the direction of drift.
Theorem 4 (Limit). Γ ⊢ inquiry ends where maintenance ends : corpse and crystal belong to chemistry.
Theorem 5 (Organization). Γ ⊢ organization preserved ∧ structure transformed : closure of production, openness of material influx.

Prediction 1 (Maintenance). Γ ⊢ regulation abolished → whole ceases with parts persisting.
Test: By Axiom 1 and Theorem 1. Persistence of the whole without regulation counts against.
Prediction 2 (Bias). Γ ⊢ matched regimes → restricted morphospace subset across independent lineages.
Test: By Theorem 3. Unbiased arrival across morphospace counts against.
Prediction 3 (Inheritance). Γ ⊢ ancestor-modified surroundings → descendant performance follows the modification.
Test: By Theorem 2. Absence of the directional difference counts against.
Prediction 4 (Drift). Γ ⊢ sustained lineages shift without converging on one optimum.
Test: By Definition (Development). Convergence from distinct origins under distinct regimes counts against.
```

### PSYCHOLOGY

```
M : Mind    St : Stimulus    It : Interpretation
Sorts: Position standing taken-from; Threshold registration degree; Transparency explicitness degree.

Axiom 1 (Taking). mind takes what arrives in terms of standing positions; nothing taken leaves both sides as found.
T(S, P) := stimulus disclosed ∧ positions revised; nothing taken leaves both sides as found.

Definition (Mind). positional framework : standings held as concepts, memories, anticipations.
Definition (Stimulus). what arrives : sensible influx from without and formal influx from standings; undergone at the locus, irreversibly.
Definition (Interpretation). taking of arrivals in terms of standings : stimulus disclosed and mind revised at once.
Definition (Perception). arrival of stimulus into position.
Definition (Memory). positions retained across succession.
Definition (Thought). traversal among retained positions toward interpretation.
Definition (Trigger). arrival triggers transformation : transformation specified by network organization and coupling history.
Definition (Projection). denies Perception : mind reads only itself. Defeat : exhibit reading forced by arrival against prior standings.
Definition (Flux). denies Memory : each moment anew. Defeat : exhibit recognition only retained positions make possible.
Definition (Behaviorism). denies Thought : input-output without traversal. Defeat : exhibit the taker changed where no output change accounts for it.

Theorem 1 (Correction). Γ ⊢ standings predict, stimulus corrects : the model updates only where prediction fails.
Theorem 2 (Limit). Γ ⊢ inquiry ends at the taken : firings enter only as taken.
Theorem 3 (Trigger). Γ ⊢ arrival triggers : significance determined within closed network coupling history.

Prediction 1 (Standing). Γ ⊢ matched stimulus + shifted standings → shifted takings.
Test: By Axiom 1. Takings tracking influx alone count against.
Prediction 2 (Revision). Γ ⊢ violated anticipation → revision signal + updated retaking; confirmed anticipation → standings unmoved.
Test: By Theorem 1. Revision without violation, or violation without revision, counts against.
Prediction 3 (Retention). Γ ⊢ retention abolished → taking-as collapses to arrival : detection persists, recognition fails.
Test: By Definition (Memory). Recognition surviving retention loss counts against.
Prediction 4 (Threshold). Γ ⊢ sub-threshold influx → report at chance with signaling continuing.
Test: By Sorts Threshold. Systematic above-chance taking without registration counts against.
```

### PHYSICS

```
Sp : Space    Tm : Time    St : Spacetime
Sorts: Substance permanence through change; Causality irreversible succession; Reciprocity mutual determination; Event joint determination; Trajectory succession of positions; Field configuration extended across positions.

Axiom 1 (Determination). every determination fixes a somewhere, a somewhen, or both jointly.
D(x, t) := somewhere fixed ∧ somewhen fixed, jointly or singly; representation ≠ undergoing.

Definition (Space). form of coexistence : pure potential for anything to be somewhere.
Definition (Time). irreversible before-and-after : change bound to temporal order; representation is not undergoing.
Definition (Spacetime). joint determination : somewhere and somewhen fixed as one; configuration requires a standpoint.
Definition (Event). joint determination fixed together : the atom of spacetime.
Definition (Field). configuration extended across positions; the generative mechanism of the Real.
Definition (Boundary). locus of observation : finite cut at which succession is undergone irreversibly.
Definition (Pointer). sampling artifact : definiteness produced by finite restriction, found at the boundary.
Definition (Flux). denies Substance : nothing persists. Defeat : exhibit conservation through traversal.
Definition (Block). denies Causality : becoming illusory. Defeat : exhibit irreversibility no standpoint unread.
Definition (Instrumentalism). denies Reciprocity : joint determination a convenience. Defeat : exhibit confirmed joint determination beyond either side alone.

Theorem 1 (Decoherence). Γ ⊢ finite access to the continuous field : succession undergone forces potentiality into pointer states; the field retains coherence unconditioned.
Theorem 2 (Antinomy). Γ ⊢ metric stasis × wave traversal : each complete in region, incompatible as whole; resolution by single stationary action extremized both ways.
Theorem 3 (Limit). Γ ⊢ inquiry ends at the standpoint : the reader as condition, never object.

Prediction 1 (Coherence). Γ ⊢ isolation extended → interference visibility extended; loss scales with coupling.
Test: By Theorem 1. Coherence unmoved by isolation counts against.
Prediction 2 (Redundancy). Γ ⊢ surviving determination imprinted redundantly across independent fragments.
Test: By Theorem 1. Readings confined to a single fragment count against.
Prediction 3 (Irreversibility). Γ ⊢ no operation on records recovers the unconditioned field.
Test: By Definition (Pointer) and Theorem 1. Recovery from records alone counts against.
```

### AGAPOLOGY

```
S : Lover — moral agent initiating    X : Beloved-kind — any bearer kept    x : Beloved    Form : Pure form
Λ : S → X → Form

Axiom 1 (Love). Λ(S,x) := pure conscious acceptance of what is + non-judgemental judgement enacted toward its betterment, with disinterested interest.

Definition (Is). acceptance pole : what is, as is; merit never its ground, fault never its bar.
Definition (Perfection). betterment pole : completion held open, never a condition of acceptance.
Definition (Enaction). joint sustaining : acceptance as contemplation held in presence; betterment as guidance offered and pressure taken up.
Definition (Gift). giving without return as its ground; spontaneous, unmotivated by gain.
Definition (Reception). grace : taken as bearing on betterment, not as verdict on worth; the deed kept self-originating.
Definition (Guidance). betterment exercised : sees plainly, directs determinately, leaves the outcome with the beloved.
Definition (Price). acceptance conditioned on merit/service/likeness : the first invariant exchanged for appraisal.
Definition (Clutching). betterment pursued as possession : the second invariant exchanged for control.
Definition (Indifference). poles held apart : acceptance without betterment, or betterment without acceptance.

Theorem 1 (Unconditionality). Γ ⊢ no merit admitted as ground, no fault admitted as bar; scope toward all that is.
Theorem 2 (Outcome-independence). Γ ⊢ keeping answers to no outcome : taken up or refused, followed or failing, standing unrevised.
Theorem 3 (Defeat). Γ ⊢ price ∨ clutching ∨ severing : each fails the pure form as applied there.
Theorem 4 (Whole). Γ ⊢ bedrock taken whole : Λ(S,x); desire/passion its divided shape, acquisitive in division.
```

### EROTOLOGY

```
S : Lover — moral agent initiating    O : Beloved — any bearer taken as answer
Eros : S → O → Bond
lack(S) := ¬H(S,O) under D(obtain H(S,O))
H, D : as in AXIOLOGY. Sorts: Bond erotic tie.

Axiom 1 (Eros). Eros(S,O) := D(H(S,O)) ∧ lack(S); ¬lack(S) → ¬Eros(S,O).

Definition (Desire). lack held as mover : absence taken up as toward-answer.
Definition (Fulfillment). completion through the other : pursued, and lapsing where met; cause beyond bearer, each answer reconstituting lack.
Definition (Deal). standing terms of want and answer : renewed with every change of need; terms native to eros.
Definition (Appraisal). other weighed for what need finds : signs read toward answer; demand Other-marked, signs misread by crystallization or projection.
Definition (Meet). bearer through whom lack moves toward answer.
Definition (Investment). expenditure toward answer : price internalized as hope.
Definition (Return). want answered from the other side : terms kept, lack quieted for the interval.
Definition (Keeping). cultivation across renewed want : repair holding expenditure and answer together; projection withdrawn by lover, bearer seen as other.
Definition (Fixation). need fastened to a bearer that does not answer : signs for the meet; striving enjoyed past answer, want renewed without narrowing lack.
Definition (Possession). answering bearer held against becoming : guarded as property.
Definition (Abandonment). bearer discarded with the answered need : use without remainder.

Theorem 1 (Conditionality). Γ ⊢ need met ⇒ lapse; renewed ⇒ rekindle; no lack, no ground.
Theorem 2 (Evaluation). Γ ⊢ other valued under aspect of need-meeting; measure moves with need.
Theorem 3 (Compatibility). Γ ⊢ gift unpriced : need described, never commended as measure of the other.

Prediction 1 (Lapse). Γ ⊢ answered need → striving lapses for the interval; renewed need → rekindle.
Test: By Theorem 1. Striving unchanged through answer, or need renewed without rekindling, counts against.
Prediction 2 (Re-pricing). Γ ⊢ need shifted, bearer constant → bearer's place in desire-structure moves.
Test: By Theorem 2. Value constant across shifted need counts against.
Prediction 3 (Repair). Γ ⊢ mended exchanges → bond endures; failures left standing → bond dissolves.
Test: By Definition (Keeping). Endurance without repair, or dissolution despite repair, counts against.
Prediction 4 (Fixation). Γ ⊢ need fastened to non-answering bearer → striving persists, lack never narrows.
Test: By Definition (Fixation). Narrowing lack under fixation counts against.
```

### AESTHETICS

```
V_aes(S,x) := D(contemplate H(S,x)) ∧ ¬D(keep H(S,x)) ∧ ¬D(obtain H(S,x)).
Sorts: S perceiver — moral agent tasting; x bearer; Schematic, Verdict, Encounter, Presence, Pain, Bearing, Pleasure, Claim, Purpose, Formless, Distance, Disclosure : as in the functions below.

Schematize : Bearer → Schematic
Discriminate : Schematic × Schematic → Verdict
Absorb : Encounter → Presence
Convert : Pain × Bearing → Pleasure
Voice : Verdict → Claim
Bound : Schematic × Purpose → Verdict
Sublime : Formless × Distance → Disclosure

Definition (Regard). beloved as beautiful : contemplation without clutching; love's further mode.
Definition (Possession). uptake become obedience : subjection, contemplation collapsed.
Definition (Kitsch). response guaranteed in advance : discrimination unemployed, nothing tasted.
Definition (Snobbery). verdict without encounter : deference counterfeiting joint verdict, tasting absent.

Theorem 1 (Disinterestedness collapse). Γ ⊢ interest added : regard collapses to agreeable/good; interest removed : contemplation restored.
Theorem 2 (Bound beauty). Γ ⊢ bound bearer : fitness to purpose belongs to the verdict; sublime discloses through failure at safe remove.
Theorem 3 (Universal voice). Γ ⊢ verdict without rule : demand on every perceiver, resting on communicability; joint attention its empirical form; private key required : no hold.
Theorem 4 (Corruption defeat). Γ ⊢ possession : subjection, not contemplation; kitsch : response without weighing, not verdict; snobbery : deference without encounter, not taste.

Prediction 1 (Covariance under immersion). schematic complexity × engagement covary while immersion holds.
Test: Persistent covariance failure, or engagement sustained while schematic access is held fixed and immersion broken, counts against.
Prediction 2 (Attentional effects). restriction of access shifts discrimination and engagement together.
Test: What cannot be contemplated cannot be tasted; unilateral shifts count against.
Prediction 3 (Repertoire-discrimination). deeper repertoire sustains richer discrimination across time.
Test: Repertoire without discrimination counts against.
Prediction 4 (Antinomy productivity). collisions of taste resolve into higher-order discriminations.
Test: Collision resolved by elimination counts against.
Prediction 5 (Disinterestedness dependence). introduced interest collapses regard; removed interest restores.
Test: Interest without collapse counts against.
Prediction 6 (Participatory emergence). joint attention generates shared discriminations no isolate shows.
Test: Common hearing and common seeing stable under joint attention and gone with its dissolution is required; persistence after dissolution counts against.
Prediction 7 (Shadow engagement). staged disowned material engages where unstaged repels; possession collapses.
Test: Unstaged material engaged as deeply, or possession without collapse, counts against.
```

### ETHICS

```
a = a : instantaneous coincidence, spanning no duration
Other : differential influx at the boundary of the node
Eff : Sing → Boundary    Aff : Sing → Permeability
Ψ : Sing × Sing → State
Ψ_t : temporal index; output an intensive state, not a truth-value
Sorts: Sing singularity; Boundary threshold of influx; State intensive outcome; Other influx at the boundary.

Axiom 1 (Determinacy). a = a secures identity by evacuating becoming; nothing of persistence follows from it.
Axiom 2 (Other). intensive continuity requires affection by an external series; duration is driven from the boundary.
Axiom 3 (Synthesis). Ψ demands two distinct autonomous systems sustained over successive intervals in reciprocal affirmation, with no sublation into a third term.

Definition (Recollection). retrieval of an antecedent identity; the present reduced to a copy of the prior.
Definition (Repetition). affirmation of the Other as condition of the new; synthesis of the self through the Other.
Definition (Deliberation). perpetual capacity to originate qualitative transformation from itself, undetermined by antecedent external grounds.
Definition (Effection). active positing of the autonomous boundary against the other.
Definition (Affection). active rendering of the boundary permeable; reception of the other as condition of becoming.
Definition (Captivation). effection abolished : Ψ(a,b) → a=a; boundary dissolved, relation collapsed into tautology.
Definition (Domination). affection abolished : Ψ(a,b) → a≠b; permeability lost, system reverted to isolation.
Definition (Dissolution). both forces lost : no forces, no field.
Definition (Affection boundary). B alters the conditions of A's deed : affection, posited from within under non-refusal; B fixes A's deed : determination, A's effection abolished.
Definition (Sense). virtual mode of differentiation through which a and b are structurally coordinated; the intensive difference persisting across actual states.
Definition (Reference). actual relational state at time t.

Theorem 1 (Veto). Γ ⊢ non-refusal = self-origination at output : a deed through A's non-refusal is A's own.
Theorem 2 (Integrity). Γ ⊢ arity(Ψ) preserved ⇔ each output self-originating with respect to the other.
Theorem 3 (Renewal). Γ ⊢ Ψ_t → Ψ_{t+1} : re-affirmed by the immanent outputs of both, never determined by the prior state alone.
Theorem 4 (Binding). Γ ⊢ binding : survives extension to all relevantly equivalent cases with self-originating output on both sides; recognized from within; no singularity legislates for another.
Theorem 5 (Division). Γ ⊢ ethics : divides into praxeology and deontology; persists nowhere as a separate foundational discipline.
```

### PRAXEOLOGY

```
A : Agent    Cap : A → Means    Delib : Possibilities → Intention    Deed : A → World
Sorts: Means capacity content; Possibilities open alternatives; Intention settled toward; World as in ONTICS.

Axiom 1 (Action). agents employ means to replace a less satisfactory state with a more satisfactory one.
Axiom 2 (Openness). until occurrence, an event is one among real possibilities; the future determinates only through occurrence.
Axiom 3 (Veto). a prepared impulse becomes a deed only through non-refusal in the interval before enactment.

Definition (Agent). subject capable of deliberation and choice; agency graded by capacity.
Definition (Capacity). unevenly distributed means; no deliberation begins from equality.
Definition (Value slopes). desirability distributed across the field; deliberation moves among retention/acquisition/augmentation.
Definition (Constraints). unenterable regions, or enterable at a price; acting within un-set limits is not affirming them.
Definition (Plan). chain of deeds as means through constraints toward an end.
Definition (Dilemma). ends colliding with no routine procedure; the generative site where character is formed.
Definition (Character). sediment of decisions in revisable steadiness.
Definition (Correction). deliberation turned back upon itself; capacity enriched by failure.
Definition (First-person). meaning and thought accessible only from within : faculties the exterior of understanding, not its interior act.
Definition (Autonomy). unity whose processes produce and maintain its components and boundary : operationally closed in process, materially open to influx.
Definition (Structural determinism). trigger ≠ instruction : circumstance occasions change; the agent's organization determines the change undergone.

Theorem 1 (Retrospective necessity). Γ ⊢ past fixity : future fixity does not follow.
Theorem 2 (Authorship). Γ ⊢ timing of awareness : authorship not transferred.
Theorem 3 (Interior inaccessibility). Γ ⊢ physicalist method : cannot deny agency.
Theorem 4 (Judgment incompleteness). Γ ⊢ every refined procedure : meets cases requiring judgment, not routine.
Theorem 5 (Authorship ground). Γ ⊢ trigger without instruction : authorship remains with deliberating organization.

Social : upward reasoning over interaction orders.
Political : institutions and justification examined under the deontological criterion.
Economic : production and exchange within institutions and outside them.
Sociology ⊥ → Social praxeology.   Political science ⊥ → Political praxeology.   Economics ⊥ → Economic praxeology.

Prediction 1 (Veto). Γ ⊢ prepared impulse + refusal in the interval → no deed; + non-refusal → deed.
Test: By Axiom 3. Deeds through refusal, or impulses deed-bound regardless, count against.
Prediction 2 (Correction). Γ ⊢ failure examined → enriched subsequent capacity under matched means.
Test: By Definition (Correction). No capacity difference counts against.
Prediction 3 (Remainder). Γ ⊢ every refined procedure → cases unsettleable by routine.
Test: By Theorem 4. A procedure settling all cases without remainder counts against.
Prediction 4 (Avowal). Γ ⊢ reported timing shifted → avowal stands where non-refusal held.
Test: By Theorem 2. Avowal tracking reported timing rather than non-refusal counts against.
```

### DEONTOLOGY

```
Oφ : obligatory    Pφ : permissible    Π : Maxim    G : Maxim → Features
c₁ ~_G c₂ :⇔ agreement on every feature in G
Sorts: φ proposition; Features relevance ground.

Definition (Space). public realm of positioned persons : where binding can arise.
Definition (Interaction). co-presence to claim : raising, pressing, contesting, answering.
Definition (Obligation). bond constituted : space and interaction unified in binding.
Definition (Person). agent as binder-and-bound : who can owe and be owed.
Definition (Moral field). agents bound by reciprocal claims, considered under the criterion.

Axiom 1 (Universalization). P(Π) ⇔ Univ(Π) ⊢ ¬Collapse(Π).
Axiom 2 (Equivalence). relevance fixed by the principle's own ground G; identity never in G; exemptions do not universalize.

Definition (Logical contradiction). collapse at statement: honored ∧ dishonored at once.
Definition (Practical contradiction). collapse at execution: universal observance undoing the act's presupposition.
Definition (Coercion). determination replacing the deed: A's effection abolished, the deed B's through A.
Definition (Consent). persuasion/example/pressure through A's non-refusal: affection posited from within.

Theorem 1 (Nesting). Γ ⊢ logical contradiction : thereby practical; converse fails.
Theorem 2 (Coercion exclusion). Γ ⊢ coerced utterance : not self-originating; no promise given.
Theorem 3 (Antinomy growth). Γ ⊢ duty × duty collision : growth through distinctions not previously contained.
Theorem 4 (Affection boundary). Γ ⊢ B alters A's conditions : affection; B fixes A's output : determination.
Theorem 5 (Specification). Γ ⊢ unstated terms : nothing determinate tested.
Theorem 6 (Performative consistency). Γ ⊢ refusal to prescribe : itself a prescription.

Prediction 1 (Coercion). Γ ⊢ utterance under determination → no promise taken : not held against the coerced.
Test: By Theorem 2. Binding upheld where determination replaced the deed counts against.
Prediction 2 (Specification). Γ ⊢ terms unstated → verdicts diverge; terms stated → verdicts converge.
Test: By Theorem 5. Convergence with terms unstated counts against.
Prediction 3 (Collapse). Γ ⊢ exhibited universalization collapse → permission refused.
Test: By Axiom 1 + Theorem 1. Permission sustained where collapse is exhibited counts against.
Prediction 4 (Refusal). Γ ⊢ sustained refusal to prescribe → directive content issued.
Test: By Theorem 6. Refusal postures without directive content count against.
```

### STRATEGICS

```
A/B : Agents    Σ : Strategies    I : Information sets    Sig : Signals    Com : Commitments

Axiom 1 (Means). any means necessary for a justified end is itself justified; justification transfers here, never originates.

Definition (Counter-action). ends pursued against another pursuing ends of his own.
Definition (Plurality). more than one deliberating locus.
Definition (Ignorance). limited understanding; asymmetric information; intent disclosed only through moves.
Definition (Interdependence). each deed conditions the other's possibilities.
Definition (Signal). cheap : costless, pooled by sincere and feigning alike; costly : borne only where the end is acknowledged.
Definition (Commitment). binding of future conduct altering present calculation.
Definition (Equilibrium). pooling : signals teach nothing; separating : signals reveal type.
Definition (Passage). natural ⇄ moral conditions moved between through strategic interaction.
Definition (Assurance). expectation that others comply : produced by enforcement, limited trust, federation, or monitored rules.
Definition (Focal point). salient option coordinating expectation without communication.
Definition (Position). structured place distributing options before any move.
Definition (Commons). rivalrous, exclusion-costly resource : whole benefit of extra withdrawal; depletion shared.
Definition (Graduated sanction). proportioned, escalating response with road back : usable because believed.
Definition (Power). acting in concert : exists only in plurality assembled.
Definition (Violence). instrumental compulsion : destroys power, creates none.
Definition (Discipline). observation, normalizing judgment, examination constituting the observed.
Definition (Recognition). standing conferred by another whose own standing conditions its value.
Definition (Enemy). publicly constituted other whose existence negates the grouping's manner of life.
Definition (Exception). suspension of norm ungoverned by norm : decision at Strategics' limit.

Theorem 1 (Repetition). Γ ⊢ future weight + observability : cooperation stable among defectors.
Theorem 2 (Separation). Γ ⊢ feignable acknowledgment : only cost separates feigned from sincere.
Theorem 3 (Echo). Γ ⊢ retaliation without return : alternating defection without end.
Theorem 4 (Bracket). Γ ⊢ no end justified here : verdict belongs to worth and obligation.
Theorem 5 (Anticipation). Γ ⊢ no arbiter + equality of ability : diffidence makes first action rational.
Theorem 6 (Assurance plurality). Γ ⊢ covenant, limited trust, federation, monitored rules : assurance producible without legitimacy verdict here.
Theorem 7 (Conditional tragedy). Γ ⊢ commons without boundaries or monitoring : overuse stable; with design from within : self-governance stable.
Theorem 8 (Aggregation limit). Γ ⊢ no neutral aggregation : ends granted, contested, or imposed — never derived by procedure here.
Theorem 9 (Power ≠ violence). Γ ⊢ compliance by fear : power absent though obedience present.
Theorem 10 (Limit). Γ ⊢ permanent exception : counsel collapses into decision and force.
```

### GNOSOLOGY

```
K : Knower    G : Given
I : Ignorance (interrogative non-possession)    N : Negation (claim-directed bracketing)
T : Truth (independent field)    C : Claim-set

Axiom 1 (First-person). the only source of knowledge whose validity the knower can trust is first-person experience.
Axiom 2 (Ignorance). inquiry presupposes non-possession.
Axiom 3 (Negation). negation applies to claims C, never to the field T.
Axiom 4 (Truth). no claim-set is the truth : C ≠ T.
Axiom 5 (Recurrence). every disclosure reopens non-possession : T → I′.

Definition (Loop). I → ¬I → N(C) → T → I′ → ⋯.
Definition (Stance). s := (i, n, t) : owned ignorance; reflexive bracketing; truth-orientation.
Definition (Status). full iff 111; partial iff i = 1 without both; inauthentic iff i = 0.
Definition (Gnosis). knowing as event, acquaintance, participation, initiation, transformation.
Definition (Givenness). appearing unbidden before any verdict.
Definition (Participation). standing-within : knower configured by what appears even as he discerns it.
Definition (Transformation). sustained acquaintance remaking the knower.
Definition (Event). first contact : rupture in which the unmet stands forth.
Definition (Acquaintance). direct relation sustained until the thing shows itself.
Definition (Initiation). disciplined entry under guidance until the practice becomes one's own.
Definition (Mark). fidelity of description; survival of bracketing; stability under comparison; endurance under adverse testing.

Theorem 1 (Non-transfer). Γ ⊢ report : never substitutes undergoing.
Theorem 2 (No pure immediacy). Γ ⊢ every mediation : open to investigation; none fully behind the knower.
Theorem 3 (Distinctness). Γ ⊢ I, N, T : pairwise irreducible — negation takes claims not the field; no claim-set is the truth; inquiry presupposes non-possession.
Theorem 4 (Authentic loop). Γ ⊢ authentic inquiry : I → ¬I → N(C) → T → I′ → ⋯, non-terminal.
Theorem 5 (No terminal possession). Γ ⊢ no disclosure : closes questioning; closure would mistake a claim-set for the field.
Theorem 6 (Classification). Γ ⊢ eight stances : 000 closed dogmatism; 001 heteronomous dogmatism; 010 nihilistic critique; 011 polemical rationalism; 100 passive agnosticism; 101 receptive contemplation; 110 deconstructive skepticism; 111 dialectical authenticity.
Theorem 7 (Dialectical authenticity). Γ ⊢ full authenticity iff 111 : ignorance owned, bracketing reflexive, truth independent, loop open.
```

## 03 · CHAIN

R → Δ_R → Influx(N) → Ω_t(i, e) → H(S, x) → V(S, x) → Λ(S, x) → V_aes(S, x) → Bind(Π) → Ψ_t(a, b) → Deed(A) → c₁ ~_G c₂
