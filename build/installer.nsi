Unicode true
!include "MUI2.nsh"
!include "LogicLib.nsh"
!include "x64.nsh"

!define PROJECT_DIR "${__FILEDIR__}/.."
!define APP_NAME "Ch1vas Code"
!define APP_VERSION "1.9.0"
!define APP_PUBLISHER "Ch1vas"
!define APP_EXE "Ch1vas Code.exe"
!define UNINSTALL_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Ch1vasCode"

!ifndef APP_SIZE_KB
  !define APP_SIZE_KB 350000
!endif

Name "${APP_NAME}"
OutFile "${PROJECT_DIR}/installer/Ch1vas-Code-Setup-${APP_VERSION}.exe"
InstallDir "$LOCALAPPDATA\Programs\Ch1vas Code"
InstallDirRegKey HKCU "Software\Ch1vas Code" "InstallDir"
RequestExecutionLevel user
BrandingText "${APP_NAME} ${APP_VERSION}"
ShowInstDetails nevershow
ShowUninstDetails nevershow

VIProductVersion "1.9.0.0"
VIAddVersionKey /LANG=1033 "ProductName" "${APP_NAME}"
VIAddVersionKey /LANG=1033 "ProductVersion" "${APP_VERSION}"
VIAddVersionKey /LANG=1033 "FileVersion" "${APP_VERSION}"
VIAddVersionKey /LANG=1033 "FileDescription" "${APP_NAME} Setup"
VIAddVersionKey /LANG=1033 "CompanyName" "${APP_PUBLISHER}"
VIAddVersionKey /LANG=1033 "LegalCopyright" "Ch1vas"

SetCompressor /SOLID lzma
SetCompressorDictSize 32

!define MUI_ICON "${PROJECT_DIR}/build/icon.ico"
!define MUI_UNICON "${PROJECT_DIR}/build/icon.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Ch1vas Code Kurulumu"
!define MUI_WELCOMEPAGE_TEXT "Bu sihirbaz, Ch1vas Code ${APP_VERSION} uygulamasını bilgisayarınıza kuracak.$\r$\n$\r$\nDevam etmek için İleri'ye tıklayın."
!insertmacro MUI_PAGE_WELCOME

!define MUI_DIRECTORYPAGE_TEXT_TOP "Ch1vas Code'un kurulacağı klasörü seçin. Kurulum için yönetici izni gerekmez."
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES

!define MUI_FINISHPAGE_TITLE "Ch1vas Code kuruldu"
!define MUI_FINISHPAGE_TEXT "Ch1vas Code artık bilgisayarınızda kurulu. Masaüstü ve Başlat menüsü kısayolları oluşturuldu.$\r$\n$\r$\nProjeleriniz bu bilgisayarda otomatik olarak saklanır. İstediğiniz klasöre de kaydedebilirsiniz."
!define MUI_FINISHPAGE_RUN "$INSTDIR\${APP_EXE}"
!define MUI_FINISHPAGE_RUN_TEXT "Ch1vas Code uygulamasını şimdi aç"
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_UNPAGE_FINISH

!insertmacro MUI_LANGUAGE "Turkish"

Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_OK|MB_ICONSTOP "Ch1vas Code 64 bit Windows gerektirir."
    Abort
  ${EndIf}
FunctionEnd

Section "Ch1vas Code" SecMain
  SectionIn RO
  SetOutPath "$INSTDIR"
  File /r "${PROJECT_DIR}/installer/win-unpacked/*.*"
  File "/ONAME=icon.ico" "${PROJECT_DIR}/build/icon.ico"

  WriteRegStr HKCU "Software\Ch1vas Code" "InstallDir" "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall.exe"

  CreateDirectory "$SMPROGRAMS\Ch1vas Code"
  CreateShortCut "$SMPROGRAMS\Ch1vas Code\Ch1vas Code.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\icon.ico" 0
  CreateShortCut "$SMPROGRAMS\Ch1vas Code\Ch1vas Code'u Kaldır.lnk" "$INSTDIR\Uninstall.exe" "" "$INSTDIR\icon.ico" 0
  CreateShortCut "$DESKTOP\Ch1vas Code.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\icon.ico" 0

  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayVersion" "${APP_VERSION}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "Publisher" "${APP_PUBLISHER}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayIcon" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${UNINSTALL_KEY}" "QuietUninstallString" '"$INSTDIR\Uninstall.exe" /S'
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "EstimatedSize" ${APP_SIZE_KB}
SectionEnd

Function un.onInit
  MessageBox MB_YESNO|MB_ICONQUESTION "Ch1vas Code bilgisayarınızdan kaldırılsın mı?" IDYES +2
  Abort
FunctionEnd

Section "Uninstall"
  Delete "$DESKTOP\Ch1vas Code.lnk"
  Delete "$SMPROGRAMS\Ch1vas Code\Ch1vas Code.lnk"
  Delete "$SMPROGRAMS\Ch1vas Code\Ch1vas Code'u Kaldır.lnk"
  RMDir "$SMPROGRAMS\Ch1vas Code"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${UNINSTALL_KEY}"
  DeleteRegKey HKCU "Software\Ch1vas Code"
SectionEnd
