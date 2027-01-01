// Example only, for a separately deployed HTTPS test site (not production).
// Copy as its own deployment config script and load BEFORE owner-ui.js.
// The checked-in production page does not load this file.
window.SLSmartHomeDeployment=Object.freeze({
  environment:'test',ready:false,
  ownerOrigin:'https://your-isolated-test.example',
  projectUrl:'https://abcdefghijklmnopqrst.supabase.co',
  publishableKey:'sb_publishable_REPLACE_WITH_TEST_PUBLIC_KEY'
});
