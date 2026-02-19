// Set a cookie
function setCookie(name: string, value: string, daysToExpire: number): void {
  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + daysToExpire);
  const cookieValue =
    encodeURIComponent(value) +
    (daysToExpire ? "; expires=" + expirationDate.toUTCString() : "");
  document.cookie = name + "=" + cookieValue + "; path=/";
}

// Get a cookie by name
function getCookie(name: string): string | null {
  try {
    const cookieName = name + "=";
    const cookieArray = document.cookie.split(";");
    for (let i = 0; i < cookieArray.length; i++) {
      let cookie = cookieArray[i];
      while (cookie.charAt(0) === " ") cookie = cookie.substring(1);
      if (cookie.indexOf(cookieName) === 0) {
        const value = cookie.substring(cookieName.length, cookie.length);
        return decodeURIComponent(value);
      }
    }
    return null;
  } catch (error) {
    return null;
  }
}

// Delete a cookie by name
function deleteCookie(name: string): void {
  setCookie(name, "", -1);
}

// Delete all cookies
function deleteAllCookies(): void {
  const cookies = document.cookie.split(";");
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i];
    const eqPos = cookie.indexOf("=");
    const name = eqPos > -1 ? cookie.substring(0, eqPos).trim() : cookie.trim();
    if (name) {
      deleteCookie(name);
    }
  }
}

export default { setCookie, getCookie, deleteCookie, deleteAllCookies };
