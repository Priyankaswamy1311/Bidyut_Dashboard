import os

js_snippet = """
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const clickables = document.querySelectorAll('button, .btn, .cam-tab, .dpad-btn, .action-btn, .install-btn, .metric-box, .vision-box, .motor-card, .stat-card, .network-card, .alert-item, .safety-item, .skill-card, .card');
        
        clickables.forEach(el => {
            el.style.cursor = 'pointer';
            el.addEventListener('mousedown', function() {
                this.style.transition = 'transform 0.1s ease';
                this.style.transform = 'scale(0.96)';
            });
            el.addEventListener('mouseup', function() {
                this.style.transform = 'scale(1)';
            });
            el.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
            el.addEventListener('click', function() {
                // Handle tabs
                if (this.classList.contains('cam-tab')) {
                    document.querySelectorAll('.cam-tab').forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                }
                // Handle install buttons
                if (this.classList.contains('btn-install')) {
                    this.classList.remove('btn-install');
                    this.classList.add('btn-installed');
                    this.innerHTML = '<span>✓</span><span>Installed</span>';
                }
            });
        });
    });
</script>
</body>
"""

directory = '/home/technical/Downloads/Bidyut_Project/app/public'
for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r') as f:
            content = f.read()
            
        if 'document.addEventListener(\'DOMContentLoaded\'' not in content and '</body>' in content:
            content = content.replace('</body>', js_snippet)
            with open(filepath, 'w') as f:
                f.write(content)
                
print("Injected JS to HTML files")
