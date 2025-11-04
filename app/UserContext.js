import { createContext, useState } from "react";
import { getServerSession } from "next-auth";

import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";

