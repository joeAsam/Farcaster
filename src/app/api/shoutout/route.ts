import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabaseClient'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const { data, error } = await supabase.from('shoutouts').insert([
      {
        sender_fid: body.sender_fid,
        recipient_fid: body.recipient_fid,
        message: body.message,
        amount_usd: body.amount_usd,
        tx_hash: body.tx_hash
      }
    ])

    if (error) throw error
    return NextResponse.json({ success: true, data })
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 })
  }
}