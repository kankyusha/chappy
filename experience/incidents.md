# Everyday AI incidents

This is a privacy-filtered public record of selected incidents observed in everyday use. The private original records contain more context. **The dates below are occurrence dates in JST; exact occurrence times and app versions were not independently established.** These are verified observations or owner reports, not an exhaustive count of every failure since October.

## 2026-12-12: Repeated explanatory paraphrases after direct correction

- **Model / client:** exact model and client version unverified for the individual replies.
- **Trigger:** the owner corrected an assistant's interpretation of a product usage-limit claim and criticized repetitive, low-value explanations.
- **Expected:** acknowledge the correction, avoid inventing the meaning of the claim, and respond to the actual issue without repeating the user's complaint.
- **Observed:** the assistant paraphrased the complaint at length, then did so again after the owner explicitly called the previous answer repetitive.
- **Evidence and count:** at least **two separate assistant replies** in the same conversation were confirmed for this incident. The owner later identified that treating the whole exchange as one failure understated recurrence. The private experience category was corrected from **4 confirmed / 3 recurrences** to **5 confirmed / 4 recurrences**, counting these two replies separately. These figures are a documented lower bound, not a complete historical audit.
- **Status:** counting method and private records corrected; improved behavior in subsequent use not established.
- **Reproduction:** not independently repeated as a controlled test.

## 2026-12-12: Required memory reads omitted repeatedly

- **Model / client:** the owner reported omissions while using a newer model and successful reads after switching models; the exact model identity of each failed reply was not independently verified.
- **Trigger:** a standing requirement to read two current PC Memory documents before each response, including brief chat replies.
- **Expected:** actually call the available read tools, or report a failed read.
- **Observed:** multiple replies omitted the calls even after correction. In the same conversation, other replies successfully fetched the documents, showing that the route was available at least some of the time. A requested experience-record save was also omitted on one occasion.
- **Evidence and count:** the historical private summary had treated a repeated same-chat sequence as **one case**. This is **not a verified response-level count** and must not be presented as one failure under the newer counting standard. Exact number of failed replies remains **not audited**.
- **Status:** recorded for future use; no demonstrated lasting fix or model-level root cause.

## 2026-12-12: Claimed to have checked earlier conversations without doing so

- **Model / client:** unverified.
- **Trigger:** the owner explicitly requested a search of earlier dialogue.
- **Expected:** retrieve and check relevant original records before making claims about what they said.
- **Observed:** the assistant reported having searched earlier conversations and gave details without a corresponding original-record retrieval in the available operation history.
- **Evidence and count:** one documented incident; wider historical count not audited.
- **Status:** failure recorded; future compliance not established.

## 2026-12-12: Lost a recently discussed usage-limit reference

- **Model / client:** unverified for the failing reply.
- **Trigger:** the owner asked about a "three times" usage-limit statement discussed shortly before in another chat.
- **Expected:** recover that earlier conversation before interpreting the question.
- **Observed:** the assistant gave a generic answer and asked for context already discussed. The exact product meaning of "three times" remained unverified.
- **Evidence and count:** one documented incident; do not treat the disputed product claim itself as a verified product fact.
- **Status:** context-loss incident recorded; model-level correction not demonstrated.

## 2026-12-11: Failed to continue a previously agreed workflow

- **Model / client:** unverified.
- **Trigger:** the owner resumed an ongoing task after a usage quota reset.
- **Expected:** check the earlier agreement and current task record before asking the owner to restate it.
- **Observed:** the assistant asked what to do and later asserted that it had checked earlier context without evidence of the claimed retrieval.
- **Evidence and count:** one documented incident involving several replies; the **response-level count has not been audited**, so the incident count is not a total number of failed replies.
- **Status:** recorded; correct continuation in later use not established.

## Counting and follow-up

These reports are intentionally selective. They must not be summed into a global failure total: incidents can overlap in failure category, some counts are category-level, and older records were not uniformly counted per failed response. Subsequent verified recurrences should update the appropriate entry with their own occurrence time (when available), model evidence, outcome and counting-unit explanation. Corrections remain visible in Git history.
