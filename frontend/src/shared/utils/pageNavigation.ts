/**
 * Page Navigation Helpers
 * These functions are exposed on window.top for use by other React applications (Feature apps)
 * to open pages either in new browser tabs or in the Shell app's tab system
 */

// Local types for Home context interop
type TabData = {
  id: string;
  title: string;
  url: string;
  type: 'iframe';
  icon?: string;
  closable?: boolean;
};

type TabUpdate = Partial<Pick<TabData, 'title' | 'url' | 'icon' | 'closable'>>;

interface HomeActions {
  addTab?: (tab: TabData) => void;
  updateTab?: (id: string, update: TabUpdate) => boolean;
  updateActiveTab?: (update: TabUpdate) => boolean;
  removeTab?: (id: string) => void;
}

interface HomeState {
  activeTabId?: string;
}

declare global {
  interface Window {
    homeActions?: HomeActions;
    homeState?: HomeState;
    openPage?: (
      url: string,
      pageTitle?: string,
      isQueryStrValEncoded?: boolean,
      addTabAfterActiveTab?: boolean
    ) => Window | null;
    openPageInNextTab?: (
      url: string,
      pageTitle?: string,
      isQueryStrValEncoded?: boolean,
      addTabAfterActiveTab?: boolean
    ) => unknown;
    isWindowTopAccessible?: () => boolean;
    renameTab?: (newName: string, tabId?: string) => boolean;
    getCurrentWindowName?: () => string;
    closeTab?: () => void;
  }
}

/**
 * Opens a page in a new browser tab
 * @param {string} url - The URL to open
 * @param {string} pageTitle - Title for the page (not used for browser tabs)
 * @param {boolean} isQueryStrValEncoded - Whether query string values are encoded (not used)
 * @param {boolean} addTabAfterActiveTab - Whether to add tab after active tab (not used)
 * @returns {Window|null} The new window object
 */
export const openPage = (
  url: string,
  pageTitle?: string,
  isQueryStrValEncoded?: boolean,
  addTabAfterActiveTab?: boolean
): Window | null => {
  if (!url) {
    return null;
  }

  // Simple window.open for new browser tab
  const newWindow = window.open(url, '_blank', 'noopener,noreferrer');

  if (!newWindow) {
    // eslint-disable-next-line no-console
    console.error('openPage: Failed to open new window (popup blocked?)');
  }

  return newWindow;
};

type OpenPageResult = { success: true; tabId: string; title: string; url: string } | Window | null;

/**
 * Opens a page in the Shell app's tab system using IframeContainer
 * @param {string} url - The URL to open in iframe
 * @param {string} pageTitle - Title for the tab
 * @param {boolean} isQueryStrValEncoded - Whether query string values are encoded (not used)
 * @param {boolean} addTabAfterActiveTab - Whether to add tab after active tab (future enhancement)
 * @returns {Object|Window|null} Tab information or browser window from fallback
 */
export const openPageInNextTab = (
  url: string,
  pageTitle?: string,
  isQueryStrValEncoded?: boolean,
  addTabAfterActiveTab?: boolean
): OpenPageResult => {
  if (!url) {
    return null;
  }

  // Generate unique tab ID using timestamp
  const time = new Date();
  const index =
    '_' +
    time.getYear() +
    time.getMonth() +
    time.getDay() +
    time.getHours() +
    time.getMinutes() +
    time.getSeconds() +
    '';
  const id = 'Tab' + index;

  // Get page title from MMClientMessage if empty
  if (pageTitle == '' || pageTitle == undefined) {
    const messageWindow = window.top as Window;
    const magazineManagerText = (messageWindow as any).MMClientMessage && (messageWindow as any).MMClientMessage.MagazineManager;
    pageTitle = String(magazineManagerText ?? '') + ' ' + index;
  }

  // Get the tab system actions from the global context
  if (window.homeActions && window.homeActions.addTab) {
    const tabData: TabData = {
      id: id,
      title: pageTitle || id,
      url: url,
      type: 'iframe',
      icon: '🌐',
      closable: true
    };

    // Note: Don't set window.name here - the iframe will get its window.name
    // from the 'name' attribute when it's created in TabContent or IframeContainer

    // Add the tab using the home context actions
    window.homeActions.addTab(tabData);

    return {
      success: true,
      tabId: tabData.id,
      title: tabData.title,
      url: tabData.url
    };
  } else {
    // eslint-disable-next-line no-console
    console.error('openPageInNextTab: Home actions not available, falling back to openPage');
    // Fallback to opening in new browser tab
    return openPage(url, pageTitle, isQueryStrValEncoded, addTabAfterActiveTab);
  }
};

/**
 * Initializes the page navigation helpers by exposing them on window.top
 * This should be called when the Shell app loads
 * @param {Object} homeActions - The actions object from HomeContext
 * @param {Object} homeState - The state object from HomeContext (optional, for accessing activeTabId)
 */
export const initializePageNavigation = (homeActions: HomeActions, homeState: HomeState | null = null) => {
  // Store home actions and state globally for access by the helper functions
  window.homeActions = homeActions;
  if (homeState) {
    window.homeState = homeState;
  }

  // Expose functions on window.top for Feature apps to use
  if (window.top) {
    window.top.openPage = openPage;
    window.top.openPageInNextTab = openPageInNextTab;
    window.top.isWindowTopAccessible = isWindowTopAccessible;
    window.top.renameTab = renameTab;
    window.top.getCurrentWindowName = getCurrentWindowName;
    window.top.closeTab = closeTab;
  } else {
    // noop
  }

  // Load the localizer script
  loadLocalizerScript();

  // Initialize message event listeners for iframe communication
  initializeMessageListeners();
};

/**
 * Renames a tab by updating its title
 * @param {string} newName - The new name/title for the tab
 * @param {string} tabId - The ID of the tab to rename (optional, uses active tab if not provided)
 */
export const renameTab = (newName: string, tabId?: string): boolean => {
  // Get the tab system actions from the global context
  if (window.homeActions && window.homeActions.updateTab) {
    // If tabId is provided, update that specific tab
    if (tabId) {
      const success = window.homeActions.updateTab(tabId, { title: newName });
      if (success) {
        return true;
      } else {
        return false;
      }
    } else {
      // If no tabId provided, update the active tab
      if (window.homeActions.updateActiveTab) {
        const success = window.homeActions.updateActiveTab({ title: newName });
        if (success) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    }
  } else {
    return false;
  }
};

/**
 * Loads the localizer script with the correct domain path
 */
const loadLocalizerScript = async (): Promise<void> => {
  try {
    // Get ContentVersion from MMClientVars in localStorage
    let version = '638896304468465380'; // fallback version
    try {
      const mmClientVars = JSON.parse(localStorage.getItem('MMClientVars') || '{}');
      if (mmClientVars.ContentVersion) {
        version = mmClientVars.ContentVersion;
      }
    } catch (error) {
      // ignore parse errors
    }

    const script = document.createElement('script');

    // Get the complete domain and remove everything after /app
    const currentUrl = window.location.href;
    const appIndex = currentUrl.indexOf('/app');
    // Remove '/app' from the URL if present, to get the base domain path
    const baseUrl = appIndex !== -1 ? currentUrl.substring(0, appIndex) : window.location.origin;
    script.src = `${baseUrl}/intranet/localizer.js.axd?v=${version}`;
    script.async = true;

    document.head.appendChild(script);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('❌ Failed to load localizer script:', err);
  }
};

/**
 * Initialize message event listeners for iframe communication
 */
export const initializeMessageListeners = (): void => {
  if (window.addEventListener) {
    window.addEventListener('message', displayMessage as EventListener, false);
  } else {
    (window as any).attachEvent('onmessage', displayMessage);
  }
};

/**
 * Display and handle messages from iframes
 * @param {MessageEvent} evt - The message event
 */
function displayMessage(evt: MessageEvent): void | boolean {
  const validOrigins = [
    'localhost',
    '.magazinemanager.',
    '.mirabelsmarketingmanager.',
    '.newspapermanager.',
    '.mirabeltechnologies.',
    '.chargebrite.'
  ];

  if (validOrigins.some(origin => evt.origin.includes(origin))) {
    const eventData: any = (evt as any).data;
    if (eventData === 'pasteClicked') {
      handlePasteClicked(evt);
    } else if (eventData && eventData.Source && String(eventData.Source).toUpperCase() == 'AD') {
      //If the request from Analytics Dashboard, refresh Home Dashboard list
      if ((window as any).App && (window as any).App.direct && (window as any).App.direct.SetupDashboard) {
        (window as any).App.direct.SetupDashboard(String(eventData.Source).toUpperCase(), eventData.isReload);
      }
    } else if (eventData === 'closeActTab') {
      //Close active tab
      closeTab();
    } else if (eventData && JSON.stringify(eventData).indexOf('MKM_Page_Reload') > -1) {
      //send passed data to MKM website pages
      document.querySelectorAll('iframe').forEach(function (el) {
        const iframe = el as HTMLIFrameElement;
        if (iframe.src.toLocaleLowerCase().indexOf('ismkm=1') > -1) {
          iframe.contentWindow?.postMessage(eventData, '*');
        }
      });
    } else {
      openAPageFromMKM(eventData);
    }
  } else {
    return false;
  }
}

/**
 * Handle paste clicked event from iframes
 * @param {MessageEvent} evt - The message event
 */
async function handlePasteClicked(evt: MessageEvent): Promise<void> {
  try {
    const clipBoardAccess = await (navigator as any).permissions.query({
      name: 'clipboard-read'
    });

    if (clipBoardAccess.state == 'prompt' || clipBoardAccess.state == 'granted') {
      const clipBoardData = await navigator.clipboard.readText();
      const updatedClipBoardAccess = await (navigator as any).permissions.query({ name: 'clipboard-read' });
      if (updatedClipBoardAccess.state == 'granted') {
        const sendDataToPasteSection = {
          source: 'pasteClicked',
          clipBoardData
        };
        (evt.source as Window)?.postMessage(sendDataToPasteSection, '*');
      }
    } else {
      throw new Error('Clipboard permissions denied');
    }
  } catch (error) {
    // ignore
  }
}

/**
 * Closes the currently active tab (replaces old ExtJS App.tabpnlMain.remove logic)
 * This function is exposed on window.top for use by iframe content
 */
export const closeTab = (): void => {
  if (window.homeActions && window.homeActions.removeTab && window.homeState) {
    const activeTabId = window.homeState.activeTabId;
    if (activeTabId) {
      // Use direct removeTab logic like the context menu close
      window.homeActions.removeTab(activeTabId);
    } else {
      // noop
    }
  } else {
    // noop
  }
};

/**
 * Open a page from MKM (Mirabel Knowledge Management)
 * @param {Object} recvData - The received data containing page information
 */
function openAPageFromMKM(recvData: any): void {
  if (!isNullOrEmpty(recvData) && !isNullOrEmpty(recvData.pgUrl)) {
    if (!(Object.prototype.hasOwnProperty.call(recvData, 'isMM') || Object.prototype.hasOwnProperty.call(recvData, 'isMKM'))) {
      const pageTitle = isNullOrEmpty(recvData.pgTitle) ? 'Contact Details' : recvData.pgTitle;

      // Use the existing openPageInNextTab function
      openPageInNextTab(recvData.pgUrl, pageTitle, false, true);
    }
  }
}

/**
 * Utility function to check if a value is null or empty
 * @param {*} value - The value to check
 * @returns {boolean} - True if null or empty, false otherwise
 */
function isNullOrEmpty(value: any): boolean {
  return value === null || value === undefined || value === '';
}

/**
 * Gets the current window's name (works correctly in iframe context)
 * @returns {string} The window name (should match the tab ID for iframes)
 */
export const getCurrentWindowName = (): string => {
  return window.name || '';
};

/**
 * Safely gets window.top if accessible
 * @returns {Window|null} window.top if accessible, null otherwise
 */
export const getTopWindow = (): Window | null => {
  if (isWindowTopAccessible()) {
    return window.top as Window;
  }
  return null;
};

export const isWindowTopAccessible = (): boolean => {
  try {
    // Try to access window.top and a property on it
    if (window.top && window.top !== window) {
      // Try to access a property to test if it's really accessible
      // Accessing location.href can throw if cross-origin
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      window.top.location.href;
      return true;
    }
    return false;
  } catch (error) {
    // If we get a security error, window.top is not accessible
    return false;
  }
};

/**
 * Cleans up the page navigation helpers
 * This should be called when the Shell app unmounts
 */
export const cleanupPageNavigation = (): void => {
  // Remove message event listeners
  if (window.removeEventListener) {
    window.removeEventListener('message', displayMessage as EventListener, false);
  } else {
    (window as any).detachEvent('onmessage', displayMessage);
  }

  if (window.top) {
    delete window.top.openPage;
    delete window.top.openPageInNextTab;
    delete window.top.isWindowTopAccessible;
    delete window.top.renameTab;
    delete window.top.getCurrentWindowName;
    delete window.top.closeTab;
  }

  delete window.homeActions;
  delete window.homeState;
};


