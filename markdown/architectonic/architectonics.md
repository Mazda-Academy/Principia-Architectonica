## ONTOLOGY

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


## EPISTEMOLOGY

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
