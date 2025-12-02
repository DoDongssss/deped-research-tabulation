<style>
    .official-header {
        text-align: center;
        margin-bottom: 30px;
        border-bottom: 3px solid #1e40af;
        padding-bottom: 20px;
        background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        padding: 20px;
        border-radius: 8px;
    }
    
    .logo-container {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 40px;
        margin-bottom: 20px;
    }
    
    .logo {
        width: 80px;
        height: 80px;
        object-fit: contain;
    }
    
    .logo-placeholder {
        width: 80px;
        height: 80px;
        background: #e5e7eb;
        border: 2px dashed #9ca3af;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        color: #6b7280;
        font-size: 12px;
        text-align: center;
        font-weight: bold;
    }
    
    .top-logos {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        padding: 0 20px;
    }
    
    .center-content {
        text-align: center;
        margin-bottom: 20px;
    }
    
    .header-title {
        margin: 0 0 10px 0;
        font-size: 24px;
        font-weight: bold;
        color: #1e40af;
    }
    
    .header-subtitle {
        margin: 0 0 5px 0;
        font-size: 16px;
        color: #374151;
        font-weight: 600;
    }
    
    .header-info {
        margin: 5px 0;
        color: #6b7280;
        font-size: 14px;
    }
    
    .report-header {
        text-align: center;
        margin-bottom: 30px;
        border-bottom: 2px solid #2563eb;
        padding-bottom: 20px;
    }
    
    .report-header h1 {
        color: #1e40af;
        margin: 0 0 10px 0;
        font-size: 28px;
        font-weight: bold;
    }
    
    .report-header p {
        margin: 5px 0;
        color: #6b7280;
    }
</style>

<div class="official-header">
    <div class="top-logos">
        <div class="logo-placeholder">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="60" height="60" rx="8" fill="#1e40af"/>
                <text x="30" y="25" text-anchor="middle" fill="white" font-family="Arial" font-size="8" font-weight="bold">eulap</text>
                <text x="30" y="40" text-anchor="middle" fill="white" font-family="Arial" font-size="6">RESEARCH</text>
                <text x="30" y="50" text-anchor="middle" fill="white" font-family="Arial" font-size="6">COMPETITION</text>
            </svg>
        </div>
        <div class="logo-placeholder">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="60" height="60" rx="8" fill="#dc2626"/>
                <text x="30" y="25" text-anchor="middle" fill="white" font-family="Arial" font-size="8" font-weight="bold">DEPED</text>
                <text x="30" y="40" text-anchor="middle" fill="white" font-family="Arial" font-size="6">DEPARTMENT</text>
                <text x="30" y="50" text-anchor="middle" fill="white" font-family="Arial" font-size="6">OF EDUCATION</text>
            </svg>
        </div>
    </div>
    <div class="center-content">
        <h1 class="header-title">DEPARTMENT OF EDUCATION</h1>
        <p class="header-subtitle">Republic of the Philippines</p>
        <p class="header-info">eulap Research Competition</p>
    </div>
    <div class="report-header">
        @yield('report-title')
        @yield('report-subtitle')
        @yield('report-info')
    </div>
</div> 