This service manages churn model retraining via logistic regression with mini-batch gradient descent. 

### **Capabilities and Workflow**
*   **Retraining Logic:** `retrainChurnModels` [L918] performs retraining. It fetches labeled samples from `prediction_history` [L701-L705], splits them 80/20 into train/holdout sets [L763-L768], and performs gradient descent [L167-L212].
*   **Staging & Approval (ML-007):** Fitted weights are staged in `churn_retraining_history` with an `approval_status` of `'pending'` [L14, L1034]. They are **not** applied to the production `ml_models` until `approveRetrainingRun()` is called by a supervisor [L15-L16, L882-L883, L1225-L1242].
*   **Weight Update:** Upon approval, `promoteStagedCoefficients` performs an `INSERT ... ON CONFLICT (name) DO UPDATE` on `ml_models` [L891-L905] and triggers `resetWeightStore()` [L1245-L1246].

### **Inputs, Outputs & Configuration**
*   **External Dependencies:** Relies on `admin_config_settings` for hyper-parameters [L405-L613].
*   **Configurable Parameters:**
    *   `churn_min_labeled_outcomes` (Default: 100) [L10-L11, L58]
    *   `churn_min_auc_roc` (Default: 0.55) [L61-L62, L441]
    *   `churn_min_f1` (Default: 0.0) [L74-L75, L472]
    *   `churn_consecutive_rejection_threshold` (Default: 3) [L68-L69, L585]
*   **Feature Transforms:** Reproduces logic from `churnPrediction` using `extractDisenrollmentVector` (14 features) [L332-L379] and `extractRecidivismVector` (8 features) [L383-L400].

### **Safeguards & Drift Monitoring**
*   **Numerical Stability:** `gradientDescent` throws on dimension mismatch [L178-L181]. The retraining logic explicitly checks for `NaN`/`Infinity` in weights or metrics, aborting the run if found [L778-L798].
*   **Quality Gates:** Runs are automatically rejected if `aucRoc < minAucRoc` or `f1 < minF1` [L824-L830]. These are recorded as `auto_rejected` [L836-L853].
*   **Consecutive Rejection Escalation (ML-008):** If the number of consecutive auto-rejected runs meets the configured threshold, an `ERROR`-level log is generated to alert operators to potential model drift or data quality issues [L955-L979].
*   **Alerting:** `alertService` notifies 'supervisor' and 'program_admin' roles upon auto-rejection [L1134-L1148].

### **Stub Behavior**
*   `alertService` is a local stub that skips actual notification delivery, logging only a message stating the service is skipped [L39, L46-L51].