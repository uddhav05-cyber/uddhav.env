# Measure the portfolio case studies

Use the measurement plan in each system design document to choose a baseline and an intervention cohort. Export numeric observations only. Keep the collection window, workload, labels, and units comparable. Retain sample sizes and document exclusions with the results.

The CSV needs the header `cohort,metric,value`. Use one row per observation and label its cohort `before` or `after`. State the unit in the metric name whenever applicable, such as `plan_latency_ms`. For a rate, use 1 for success and 0 for failure. Give each latency slice its own metric name.

```sh
python docs/measurement/compare_case_study_metrics.py observations.csv --metric plan_latency_ms --aggregate p95
```

The tool reports both sample sizes, before and after values, the raw change, and the relative percentage change. Rates are reported as percentages and their raw change is in percentage points. A zero baseline leaves relative change undefined. Percentiles use the nearest rank. Inspect small samples and uncontrolled cohorts before drawing conclusions.
