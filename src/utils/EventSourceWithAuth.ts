// EventSourceWithAuth.ts
// A custom implementation of EventSource that supports authorization headers

interface EventSourceWithAuthOptions {
  headers?: Record<string, string>;
  withCredentials?: boolean;
}

interface EventSourceWithAuthEvents {
  onopen?: (event: Event) => void;
  onmessage?: (event: MessageEvent) => void;
  onerror?: (error: Event) => void;
}

class EventSourceWithAuth implements EventSourceWithAuthEvents {
  private xhr: XMLHttpRequest;
  private events: EventSourceWithAuthEvents = {};
  private lastEventId = '';
  private url: string;
  private options: EventSourceWithAuthOptions;
  private retryTime = 1000;
  private connectionInProgress = false;
  private aborted = false;

  constructor(url: string, options: EventSourceWithAuthOptions = {}) {
    this.url = url;
    this.options = options;
    this.xhr = new XMLHttpRequest();
    this.connect();
  }

  set onopen(callback: ((event: Event) => void) | undefined) {
    this.events.onopen = callback;
  }

  set onmessage(callback: ((event: MessageEvent) => void) | undefined) {
    this.events.onmessage = callback;
  }

  set onerror(callback: ((error: Event) => void) | undefined) {
    this.events.onerror = callback;
  }

  public close(): void {
    this.aborted = true;
    if (this.xhr) {
      this.xhr.abort();
    }
  }

  private connect(): void {
    if (this.connectionInProgress || this.aborted) {
      return;
    }

    this.connectionInProgress = true;
    const xhr = this.xhr;
    xhr.open('GET', this.url, true);
    xhr.responseType = 'text';
    xhr.withCredentials = !!this.options.withCredentials;
    xhr.setRequestHeader('Accept', 'text/event-stream');
    xhr.setRequestHeader('Cache-Control', 'no-cache');

    // Set Last-Event-ID if we have one
    if (this.lastEventId) {
      xhr.setRequestHeader('Last-Event-ID', this.lastEventId);
    }

    // Add custom headers if any
    if (this.options.headers) {
      Object.keys(this.options.headers).forEach((key) => {
        xhr.setRequestHeader(key, this.options.headers![key]);
      });
    }

    let buffer = '';

    xhr.onreadystatechange = () => {
      if (xhr.readyState === XMLHttpRequest.OPENED) {
        // Connection opened
      } else if (xhr.readyState === XMLHttpRequest.HEADERS_RECEIVED) {
        const contentType = xhr.getResponseHeader('Content-Type');
        if (!contentType || !contentType.includes('text/event-stream')) {
          this.aborted = true;
          xhr.abort();
          if (this.events.onerror) {
            const error = new Event('error');
            this.events.onerror(error);
          }
        } else if (this.events.onopen) {
          const event = new Event('open');
          this.events.onopen(event);
        }
      } else if (xhr.readyState === XMLHttpRequest.LOADING || xhr.readyState === XMLHttpRequest.DONE) {
        // Get new response text
        const newChunk = xhr.responseText.substring(buffer.length);
        if (newChunk) {
          buffer += newChunk;
          
          // Process the new data
          const parts = buffer.split(/\r\n|\r|\n/);          
          // Process complete lines
          for (const line of parts) {
            this.processLine(line);
          }
        }

        if (xhr.readyState === XMLHttpRequest.DONE) {
          if (!this.aborted && xhr.status === 200) {
            // Reconnect after retry time if the connection closed normally
            setTimeout(() => {
              console.log('Reconnecting...');
              if (!this.aborted) {
                this.connectionInProgress = false;
                this.connect();
              }
            }, this.retryTime);
          } else {
            this.connectionInProgress = false;
            if (this.events.onerror) {
              const error = new Event('error');
              this.events.onerror(error);
            }
          }
        }
      }
    };

    xhr.send();
  }

  private processLine(line: string): void {
    // Ignore comments and empty lines
    if(line == "" ){
      return;
    }
    const messages = line.split("~~");
    let message = ""
    if (messages.length < 2) {
      
      if (messages[0].startsWith('COMPLETE') || messages[0].startsWith('ERROR') || messages[0].startsWith('FAILED')) {
        this.aborted = true;
        this.xhr.abort();
        message = messages[0];
      }
    } else{
      message = messages[1];
    }

    if (this.events.onmessage) {
      const messageEvent = new MessageEvent('message', {
        data: message.trim(),
        lastEventId: this.lastEventId,
        origin: window.location.origin,
      });
      this.events.onmessage(messageEvent);
    }
  }
}

export default EventSourceWithAuth;
