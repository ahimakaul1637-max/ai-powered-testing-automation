# AI Prompt Contracts

## Test Generation

Input: user objective, target site, device profile.  
Output JSON: title, steps, validations, edgeCases, expectedOutcomes.

## Failure Analysis

Input: failed step, logs, screenshot descriptions, DOM hints.  
Output JSON: title, severity, summary, reproductionSteps, suggestedFixes.

## Visual Validation

Input: baseline metadata, current screenshot metadata, mismatch score.  
Output JSON: verdict, risk, observations, recommendations.
