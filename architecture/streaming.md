# Streaming boundary

`authorized upload → private source → processing job → FFmpeg renditions → HLS package → quality control → rights gate → signed delivery`

Playback authorization checks account/profile state, maturity, plan entitlement, territory, license window, release status, and device policy. The successful response contains a short-lived token or signed manifest path.

Operational failures must be traceable without exposing raw worker messages to viewers. Track startup success, time to first frame, rebuffering, rendition switches, fatal errors, and completion.
