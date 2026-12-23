"""A folder for compiled helpers that only this user can write to. What lies there is loaded as code, so a shared temp folder is not safe."""
import os
import stat


def private_cache(name=""):
    """~/.cache/destroy-that-sea/art/<name>, made when missing. Raises when somebody else owns it or could write to it."""
    folder = os.path.join(os.path.expanduser("~"), ".cache", "destroy-that-sea", "art")
    for path in (folder, os.path.join(folder, name)) if name else (folder,):
        os.makedirs(path, mode=0o700, exist_ok=True)
        about = os.lstat(path)
        if not stat.S_ISDIR(about.st_mode) or about.st_uid != os.getuid():
            raise PermissionError(f"{path} does not belong to this user")
        if about.st_mode & 0o077:
            os.chmod(path, 0o700)
    return os.path.join(folder, name) if name else folder
